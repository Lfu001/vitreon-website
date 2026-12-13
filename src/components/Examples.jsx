import React from 'react';
import CodeBlock from '@theme/CodeBlock';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export default function Examples() {
  const {siteConfig: {customFields: {examplesUrl}}} = useDocusaurusContext();
  return examplesUrl
    ? <CodeBlock language="bash">{`git clone ${examplesUrl} vitreon-examples
cd vitreon-examples`}</CodeBlock>
    : <p>Open the <code>vitreon-examples</code> folder supplied with the preview.
      Run the commands below from its root.</p>;
}
