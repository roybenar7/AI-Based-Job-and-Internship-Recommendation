import { useEffect, useState } from 'react';
import OpportunityCard from '../cards/OpportunityCard.jsx';
import ApplyForm from '../forms/ApplyForm.jsx';
import Field from '../forms/Field.jsx';
import { getListings, loadApplications, addApplication } from '../../services/jobService.js';

const unique = (items, key) => [...new Set(items.map((item) => item[key]))];

// Shared by the Internships and Jobs pages.
export default function ListingPage({ type, title }) {
  const [items, setItems] = useState(null);
  const [failed, setFailed] = useState(false);
  const [applications, setApplications] = useState(loadApplications);
  const [search, setSearch] = useState('');
  const [mode, setMode] = useState('');
  const [location, setLocation] = useState('');

  function load() {
    setFailed(false);
    getListings(type).then(setItems).catch(() => setFailed(true));
  }
  useEffect(() => { load(); }, [type]);

  function apply(item) {
    const list = addApplication(item);
    if (list) setApplications(list);
    return Boolean(list);
  }

  if (failed) return <div className="card empty"><p>Could not load listings.</p><button className="btn" onClick={load}>Try again</button></div>;
  if (!items) return <p role="status">Loading listings…</p>;

  const query = search.trim().toLowerCase();
  const shown = items.filter((item) =>
    [item.role, item.company, ...item.skills].join(' ').toLowerCase().includes(query) &&
    (!mode || item.mode === mode) && (!location || item.location === location));

  return (
    <>
      <h1>{title}</h1>
      <p className="muted">Sample listings. Companies and pay are made up.</p>
      <div className="toolbar">
        <Field label="Search role, company or skill" name="search" type="search" value={search} onChange={(e) => setSearch(e.target.value)} />
        <Field label="Work mode" name="mode" options={unique(items, 'mode')} value={mode} onChange={(e) => setMode(e.target.value)} />
        <Field label="Location" name="location" options={unique(items, 'location')} value={location} onChange={(e) => setLocation(e.target.value)} />
        <button type="button" className="btn secondary" onClick={() => { setSearch(''); setMode(''); setLocation(''); }}>Clear filters</button>
      </div>
      <p role="status">{shown.length ? `${shown.length} found` : 'No matches. Try another search or clear the filters.'}</p>
      <div className="grid listings">
        {shown.map((item) => (
          <OpportunityCard key={item.id} item={item}>
            <p>{item.pay}<br />{item.mode}{item.duration && `, ${item.duration}`}</p>
            <ApplyForm item={item} applied={applications.some((a) => a.id === item.id)} onApply={apply} />
          </OpportunityCard>
        ))}
      </div>
    </>
  );
}
