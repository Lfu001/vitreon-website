import React from 'react';
import CodeBlock from '@theme/CodeBlock';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export default function Install() {
  const {siteConfig: {customFields: {version}}} = useDocusaurusContext();
  if (!version) {
    return <p>Vitreon is in preview. Open the supplied <code>shop</code> starter
      project in your terminal. Its Cargo manifest already includes Vitreon and
      the <code>futures</code> executor.</p>;
  }
  return <CodeBlock language="bash">{`cargo new shop
cd shop
cargo add vitreon@${version} futures@0.3`}</CodeBlock>;
}
