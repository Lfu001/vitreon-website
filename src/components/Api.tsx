import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export default function Api({item, children}: {item: string; children: React.ReactNode}) {
  const api = useDocusaurusContext().siteConfig.customFields?.api;
  const label = <code>{children}</code>;
  return typeof api === 'string' ? <a href={api + item}>{label}</a> : label;
}
