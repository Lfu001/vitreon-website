import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export default function Api({item, children}) {
  const {siteConfig: {customFields: {api}}} = useDocusaurusContext();
  const label = <code>{children}</code>;
  return api ? <a href={api + item}>{label}</a> : label;
}
