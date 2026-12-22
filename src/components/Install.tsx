import React from 'react';
import Translate from '@docusaurus/Translate';
import CodeBlock from '@theme/CodeBlock';
import release from '../../release.json';

export default function Install() {
  return <>
    <CodeBlock language="bash">{'cargo new shop\ncd shop'}</CodeBlock>
    {release.version
      ? <CodeBlock language="bash">{`cargo add vitreon@=${release.version} futures@0.3`}</CodeBlock>
      : <p><Translate id="install.unreleased">
          Vitreon has not been published to crates.io yet. The installation command will appear here after the first release.
        </Translate></p>}
  </>;
}
