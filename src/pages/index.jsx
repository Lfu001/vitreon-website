import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import CodeBlock from '@theme/CodeBlock';

const stock = [{sku: 42, available: 3}, {sku: 63, available: 8}, {sku: 85, available: 12}];

function Query() {
  const [limit, setLimit] = useState(5);
  const rows = stock.filter(item => item.available < limit);
  return <section className="query" aria-label="Sample inventory query">
    <div className="queryControls">
      <label htmlFor="limit">Stock below</label>
      <select id="limit" value={limit} onChange={event => setLimit(Number(event.target.value))}>
        {[2, 5, 10, 15].map(n => <option key={n} value={n}>{n} units</option>)}
      </select>
    </div>
    <CodeBlock language="rust">{`Stock::select((Stock::sku, Stock::available))
    .filter(Stock::available.lt(${limit}_i64))
    .order_by(Stock::sku.asc())`}</CodeBlock>
    <div className="result" aria-live="polite">
      <table>
        <caption>Matching rows · {rows.length}</caption>
        <thead><tr><th scope="col">sku</th><th scope="col">available</th></tr></thead>
        <tbody>{rows.map(row => <tr key={row.sku}><td>{row.sku}</td><td>{row.available}</td></tr>)}</tbody>
      </table>
    </div>
  </section>;
}

export default function Home() {
  return <Layout description="Query relational data inside your application. Choose a temporary, project, user or path-based database.">
    <main className="home">
      <section className="intro">
        <div className="introInner">
          <img width="96" height="98" src="/mark.svg" alt=""/>
          <h1>Vitreon</h1>
          <p>An embedded relational database with compile-time checks for schemas and queries.</p>
          <Link className="button button--primary button--lg" to="/docs/getting-started/">Get Started</Link>
        </div>
      </section>
      <section className="feature">
        <div>
          <h2>Catch mistakes as you code</h2>
          <p>A misspelled column or a text value in this numeric comparison fails to compile. The matching rows depend on the data. Change the threshold to try it.</p>
          <Link to="/docs/queries/">Learn how to query rows</Link>
        </div>
        <Query/>
      </section>
      <section className="feature">
        <div>
          <h2>Choose where data lives</h2>
          <p>Start in memory. Give each checkout its own database, share one across your projects or pick a directory. Your queries stay the same.</p>
          <Link to="/docs/targets/">Compare database targets</Link>
        </div>
        <div className="locations">
          <Tabs>
            <TabItem value="memory" label="Temporary">
              <CodeBlock language="rust">{'let target = Target::temporary();'}</CodeBlock>
              Start fresh on every run.
            </TabItem>
            <TabItem value="project" label="Project">
              <CodeBlock language="rust">{'let target = Target::project("shop")?;'}</CodeBlock>
              Use the checkout containing your <code>vitreon.toml</code>.
            </TabItem>
            <TabItem value="global" label="Global">
              <CodeBlock language="rust">{'let target = Target::global("shop")?;'}</CodeBlock>
              Share the same named database across projects for one user.
            </TabItem>
            <TabItem value="path" label="Path">
              <CodeBlock language="rust">{'let target = Target::path(data_dir.join("shop"));'}</CodeBlock>
              Choose an unused directory under your local data folder.
            </TabItem>
          </Tabs>
        </div>
      </section>
      <section className="feature">
        <div>
          <h2>Run it inside your app</h2>
          <p>The Iced task list saves changes locally by default. Switch to a temporary list for a trial run that clears on exit.</p>
          <Link to="/docs/examples/">Explore the examples</Link>
        </div>
        <img className="tasks" src="/tasks.png" alt="Two of five trip tasks checked off in a temporary Iced task list" loading="lazy"/>
      </section>
    </main>
  </Layout>;
}
