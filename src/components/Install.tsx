import React from 'react';
import CodeBlock from '@theme/CodeBlock';
import release from '../../release.json';

export default function Install() {
  return <CodeBlock language="bash">{`cargo new shop
cd shop
cargo add vitreon@=${release.version} futures@0.3`}</CodeBlock>;
}
