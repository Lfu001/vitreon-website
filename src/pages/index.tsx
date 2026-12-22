import React, {useState} from 'react';
import Translate, {translate} from '@docusaurus/Translate';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import CodeBlock from '@theme/CodeBlock';

const stock = [{sku: 42, available: 3}, {sku: 63, available: 8}, {sku: 85, available: 12}];
const feature = 'mx-auto grid w-[90%] max-w-[1100px] items-center gap-6 py-11 md:grid-cols-[4fr_5fr] md:gap-[8%] md:py-[6vw] [&>*]:min-w-0';
const heading = 'text-balance text-[clamp(1.8rem,3.1vw,2.55rem)] leading-tight tracking-tight';
const intro = 'max-w-[40ch] text-(--subtle) md:text-lg';
const link = 'font-bold underline underline-offset-4';

function Query() {
  const [limit, setLimit] = useState(5);
  const rows = stock.filter(item => item.available < limit);
  return <section className="overflow-hidden rounded-xl border border-solid border-(--rule) [&_.theme-code-block]:m-0 [&_.theme-code-block]:rounded-none [&_.theme-code-block]:shadow-none">
    <div className="flex items-center justify-between gap-2 px-4 py-3 font-bold">
      <label htmlFor="limit"><Translate id="query.filter">Stock below</Translate></label>
      <select className="cursor-pointer rounded-md border border-solid border-(--rule) bg-(--mist) px-3 py-1 [font:inherit] text-(--ifm-color-primary)" id="limit" value={limit} onChange={event => setLimit(Number(event.target.value))}>
        {[2, 5, 10, 15].map(n => <option key={n} value={n}>
          <Translate id="query.units" values={{count: n}}>{'{count} units'}</Translate>
        </option>)}
      </select>
    </div>
    <CodeBlock language="rust">{`Stock::select((Stock::sku, Stock::available))
    .filter(Stock::available.lt(${limit}_i64))
    .order_by(Stock::sku.asc())`}</CodeBlock>
    <div className="px-4 py-3" aria-live="polite">
      <table className="m-0 table w-full table-fixed text-left font-mono text-sm [&_tr]:border-none [&_td]:border-none [&_th]:border-none [&_th]:bg-(--mist)">
        <caption className="mb-2 text-left font-sans font-semibold text-(--subtle)">
          <Translate id="query.matches" values={{count: rows.length}}>{'Matching rows · {count}'}</Translate>
        </caption>
        <thead><tr><th scope="col">sku</th><th scope="col">available</th></tr></thead>
        <tbody>{rows.map(row => <tr key={row.sku}><td>{row.sku}</td><td>{row.available}</td></tr>)}</tbody>
      </table>
    </div>
  </section>;
}

export default function Home() {
  return <Layout description={translate({id: 'home.description', message: 'Query relational data inside your application. Choose a temporary, project, user or path-based database.'})}>
    <main>
      <section className="grid justify-items-center gap-4 bg-(--mist) px-6 py-12 text-center md:py-16">
        <img className="h-auto w-20 md:w-24" width="96" height="98" src={useBaseUrl('/mark.svg')} alt=""/>
        <h1 className="m-0 text-[clamp(3.7rem,7vw,5.5rem)] leading-none tracking-[-.065em]">Vitreon</h1>
        <p className="m-0 max-w-[46ch] text-balance text-xl leading-normal font-medium text-(--subtle) md:text-2xl">
          <Translate id="home.tagline">An embedded relational database with compile-time checks for schemas and queries.</Translate>
        </p>
        <Link className="button button--primary button--lg mt-2" to="/docs/getting-started/">
          <Translate id="home.start">Get Started</Translate>
        </Link>
      </section>
      <section className={feature}>
        <div>
          <h2 className={heading}><Translate id="home.query">Catch mistakes as you code</Translate></h2>
          <p className={intro}><Translate id="home.query.details">A misspelled column or a text value in this numeric comparison fails to compile. The matching rows depend on the data. Change the threshold to try it.</Translate></p>
          <Link className={link} to="/docs/queries/"><Translate id="home.query.link">Learn how to query rows</Translate></Link>
        </div>
        <Query/>
      </section>
      <section className={feature + ' border-0 border-t border-solid border-(--rule)'}>
        <div>
          <h2 className={heading}><Translate id="home.targets">Choose where data lives</Translate></h2>
          <p className={intro}><Translate id="home.targets.details">Start in memory. Give each checkout its own database, share one across your projects or pick a directory. Your queries stay the same.</Translate></p>
          <Link className={link} to="/docs/targets/"><Translate id="home.targets.link">Compare database targets</Translate></Link>
        </div>
        <div className="[&_.tabs__item]:px-2 [&_.tabs__item]:text-sm md:[&_.tabs__item]:px-4">
          <Tabs>
            <TabItem value="memory" label={translate({id: 'target.memory', message: 'Temporary'})}>
              <CodeBlock language="rust">{'let target = Target::temporary();'}</CodeBlock>
              <Translate id="target.memory.details">Start fresh on every run.</Translate>
            </TabItem>
            <TabItem value="project" label={translate({id: 'target.project', message: 'Project'})}>
              <CodeBlock language="rust">{'let target = Target::project("shop")?;'}</CodeBlock>
              <Translate id="target.project.details" values={{file: <code>vitreon.toml</code>}}>{'Use the checkout containing your {file}.'}</Translate>
            </TabItem>
            <TabItem value="global" label={translate({id: 'target.global', message: 'Global'})}>
              <CodeBlock language="rust">{'let target = Target::global("shop")?;'}</CodeBlock>
              <Translate id="target.global.details">Share the same named database across projects for one user.</Translate>
            </TabItem>
            <TabItem value="path" label={translate({id: 'target.path', message: 'Path'})}>
              <CodeBlock language="rust">{'let target = Target::path(data_dir.join("shop"));'}</CodeBlock>
              <Translate id="target.path.details">Choose an unused directory under your local data folder.</Translate>
            </TabItem>
          </Tabs>
        </div>
      </section>
    </main>
  </Layout>;
}
