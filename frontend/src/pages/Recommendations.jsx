import { useState } from 'react';
import OpportunityCard from '../components/cards/OpportunityCard.jsx';
import { internships } from '../data/sampleInternships.js';
import { jobs } from '../data/sampleJobs.js';
import { loadProfile } from '../services/profileService.js';
import { matchListing } from '../services/matching.js';

export default function Recommendations() {
  const [category, setCategory] = useState('All');
  const profile = loadProfile();
  const groups = { Internships: internships, Jobs: jobs };

  return (
    <>
      <h1>AI recommendations</h1>
      <p className="note">Preview with sample listings. No AI is connected yet: scores only count how many required skills are in your profile.</p>
      <div className="actions">
        {['All', 'Internships', 'Jobs'].map((name) => (
          <button key={name} className={category === name ? 'btn' : 'btn secondary'} aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>
        ))}
      </div>
      {Object.entries(groups).filter(([name]) => category === 'All' || category === name).map(([name, list]) => (
        <section key={name}>
          <h2>Recommended {name.toLowerCase()}</h2>
          <div className="grid listings">
            {list.map((item) => matchListing(item, profile)).sort((a, b) => b.score - a.score).map((item) => (
              <OpportunityCard key={item.id} item={item}>
                <p><strong>{item.score}% sample match</strong></p>
                <progress value={item.score} max="100" aria-label="Match score" />
                <p>Matching: {item.matching.join(', ') || 'none'}<br />Missing: {item.missing.join(', ') || 'none'}</p>
                <p className="muted">{item.reasons.join(' ')}</p>
              </OpportunityCard>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
