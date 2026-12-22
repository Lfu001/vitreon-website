import React from 'react';
import Translate from '@docusaurus/Translate';
import CodeBlock from '@theme/CodeBlock';
import release from '../../release.json';

export default function Install() {
  return <>
    <CodeBlock language="bash">{'cargo new shop\ncd shop'}</CodeBlock>
    {!release.version && <p><Translate id="install.unreleased">
      Vitreon has not been published to crates.io yet. The dependency command below will work after the first release.
    </Translate></p>}
    <CodeBlock language="bash">{`cargo add vitreon${release.version ? '@' + release.version : ''} futures@0.3`}</CodeBlock>
  </>;
}
