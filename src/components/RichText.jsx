import { Fragment } from 'react';

/** Renders a list of text runs, where `{ bold: '...' }` runs become <strong>. */
export default function RichText({ runs }) {
  return runs.map((run, i) =>
    typeof run === 'string' ? <Fragment key={i}>{run}</Fragment> : <strong key={i}>{run.bold}</strong>
  );
}
