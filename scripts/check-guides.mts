import {execFileSync} from 'node:child_process';
import {copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';

// Run the published snippets together, using a fresh store and a sibling of the
// generated tutorial project so relative Cargo dependencies resolve identically.
function snippets(page: string, count: number) {
  const body = readFileSync(`docs/${page}.mdx`, 'utf8');
  const blocks = [...body.matchAll(/^```rust[^\n]*\n([\s\S]*?)^```$/gm)].map(match => match[1]);
  if (blocks.length !== count) throw Error(`Review the Rust snippets in ${page}.`);
  return blocks;
}

const [intro] = snippets('getting-started', 1);
const [prepare, read, restock] = snippets('queries', 3);
const [reserve, orders] = snippets('transactions', 2);
const [backup, restore] = snippets('backup', 2);
const [history, migrate] = snippets('migration', 2);
const schema = intro.split('fn main()')[0]
  .replace('derive(Table)', 'derive(Table, Params)')
  .replace('#[derive(Schema)]', '#[derive(Schema)]\n#[vitreon(history = history_v1)]');
const source = `
use vitreon::{Migration, Params, SchemaHistory, Uuid};
use std::sync::OnceLock;
${schema}
type StockV1 = Stock;
type ShopV1 = Shop;
fn history_v1() -> &'static SchemaHistory {
    static HISTORY: OnceLock<SchemaHistory> = OnceLock::new();
    let lineage = Uuid::from_bytes([0x3a, 0x56, 0x29, 0x60, 0xe4, 0xc5, 0x4e, 0x8b, 0x81, 0xd5, 0x7b, 0x4c, 0xaf, 0x11, 0x91, 0x03]);
    HISTORY.get_or_init(|| SchemaHistory::initial::<ShopV1>(lineage, 1).unwrap())
}
#[derive(Table)]
struct StockV2 { #[vitreon(primary_key)] sku: i64, on_hand: i64 }
#[derive(Schema)]
#[vitreon(history = history_v2)]
#[allow(dead_code)]
struct ShopV2 { stock: StockV2 }
${history}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    block_on(async {
        let root = std::env::current_dir()?.canonicalize()?;
        let target = Target::path(root.join("source"));
        {
            let db = Database::<ShopV1>::create(&target).await?;
            ${prepare}
            ${read}
            ${reserve}
            ${orders}
            ${backup}
            ${restore}
            let list = copy.prepare(&Pipeline::new(PipelineDescriptor {
                operation: ${restock},
                params: ParamLayout::<()>::new(),
            })).await?;
            copy.transaction(async |tx| {
                let tickets = tx.submit(Commands::read(list.bind(())?)).await?;
                {
                    let mut rows = tx.readback(tickets.reads).await?;
                    assert_eq!(rows.try_next().await?, Some((42, 1)));
                    assert_eq!(rows.try_next().await?, None);
                }
                Ok::<_, Box<dyn std::error::Error>>(tx.complete(()))
            }).await?;
        }
        ${migrate}
        use vitreon::{Commands, ParamLayout, Pipeline, PipelineDescriptor};
        let lookup = db.prepare(&Pipeline::new(PipelineDescriptor {
            operation: StockV2::select(StockV2::on_hand).filter(StockV2::sku.eq(42_i64)),
            params: ParamLayout::<()>::new(),
        })).await?;
        db.transaction(async |tx| {
            let tickets = tx.submit(Commands::read(lookup.bind(())?)).await?;
            {
                let mut rows = tx.readback(tickets.reads).await?;
                assert_eq!(rows.try_next().await?, Some(1));
                assert_eq!(rows.try_next().await?, None);
            }
            Ok::<_, Box<dyn std::error::Error>>(tx.complete(()))
        }).await?;
        Ok(())
    })
}
`;

const cwd = mkdtempSync('.preview/guide-test-');
try {
  for (const file of ['Cargo.toml', 'rust-toolchain.toml']) {
    copyFileSync('.preview/shop/' + file, cwd + '/' + file);
  }
  mkdirSync(cwd + '/src');
  const run = (code: string) => {
    writeFileSync(cwd + '/src/main.rs', code);
    execFileSync('cargo', ['run', '--quiet', '--target-dir', resolve('.preview/guide-target')], {cwd, stdio: 'inherit'});
  };
  run(intro);
  run(source);
  console.log('Verified insertion, stock reservations, restored rows and the migrated quantity.');
} finally {
  rmSync(cwd, {recursive: true, force: true});
}
