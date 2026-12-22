import {execFileSync} from 'node:child_process';
import {cpSync, existsSync, mkdirSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import release from '../release.json' with {type: 'json'};

const [repo, sha = release.revision] = process.argv.slice(2);
if (!repo || !/^[a-f0-9]{40}$/.test(sha)) {
  throw Error('Usage: npm run api -- /path/to/vitreon [full-commit-sha]');
}
const run = (command: string, args: string[], cwd: string) => execFileSync(command, args, {cwd, stdio: 'inherit'});
const source = resolve('.preview', sha);
const shop = resolve('.preview/shop');
mkdirSync(source, {recursive: true});
mkdirSync(resolve(shop, 'src'), {recursive: true});
const archive = resolve('.preview', sha + '.tar');
run('git', ['archive', '--format=tar', '-o', archive, sha], repo);
run('tar', ['-xf', archive], source);
run('cargo', ['doc', '--locked', '-p', 'vitreon', '--no-deps', '--target-dir', 'target'], source);
cpSync(resolve(source, 'target/doc'), resolve(source, 'static/api'), {recursive: true});
writeFileSync('.preview/revision', sha + '\n');

// Use a path dependency only in the developer's local exercise project.
writeFileSync(resolve(shop, 'Cargo.toml'), `[package]
name = "shop"
version = "0.1.0"
edition = "2024"

[dependencies]
vitreon = { path = "../${sha}/crates/vitreon" }
futures = "0.3"
`);
cpSync(resolve(source, 'rust-toolchain.toml'), resolve(shop, 'rust-toolchain.toml'));
const main = resolve(shop, 'src/main.rs');
if (!existsSync(main)) writeFileSync(main, 'fn main() {}\n');
console.log('Prepared the local exercise in .preview/shop');
