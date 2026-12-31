export default function OpportunityCard({ item, children }) {
  return (
    <article className="card">
      <h3>{item.role}</h3>
      <p className="muted">{item.company}, {item.location}</p>
      <div className="tags">{item.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
      <details>
        <summary>View details</summary>
        <p>{item.description}</p>
        <p><strong>Pay:</strong> {item.pay}<br /><strong>Work mode:</strong> {item.mode}</p>
      </details>
      {children}
    </article>
  );
}
