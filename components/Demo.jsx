'use client';
import { useState } from 'react';
export default function Demo({ project }) {
  const [period, setPeriod] = useState('Month');
  const values = { Week: Math.round(Number(project.value.replaceAll(',', '')) / 4), Month: Number(project.value.replaceAll(',', '')), Year: Number(project.value.replaceAll(',', '')) * 12 };
  return <div className="card"><label htmlFor="period">Reporting period</label>
    <select className="demo-select" id="period" value={period} onChange={e => setPeriod(e.target.value)}>{Object.keys(values).map(k => <option key={k}>{k}</option>)}</select>
    <h2>{project.metric}</h2><p aria-live="polite">{values[period].toLocaleString('en-GB')}</p>
  </div>;
}
