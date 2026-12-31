import { useState } from 'react';
import { Link } from 'react-router-dom';
import Field from '../components/forms/Field.jsx';
import { loadApplications } from '../services/jobService.js';

export default function Applications() {
  const [applications] = useState(loadApplications);
  const [status, setStatus] = useState('All');
  const [search, setSearch] = useState('');
  const shown = applications.filter((a) =>
    (status === 'All' || a.status === status) &&
    `${a.role} ${a.company}`.toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <>
      <h1>My applications</h1>
      <p className="muted">Demo history. Statuses are sample values.</p>
      <Field label="Search job title or company" name="search" type="search" value={search} onChange={(e) => setSearch(e.target.value)} />
      <div className="actions">
        {['All', 'Pending', 'Under Review', 'Accepted', 'Rejected'].map((name) => (
          <button key={name} className={status === name ? 'btn' : 'btn secondary'} aria-pressed={status === name} onClick={() => setStatus(name)}>{name}</button>
        ))}
      </div>
      {!shown.length && <p className="card empty">No applications match. <Link to="/internships">Find internships</Link></p>}
      {shown.map((a) => (
        <article key={a.id} className="card application">
          <div><h3>{a.role}</h3><p className="muted">{a.company}, applied {a.date}</p></div>
          <span className={`badge ${a.status.split(' ')[0].toLowerCase()}`}>{a.status}</span>
        </article>
      ))}
    </>
  );
}
