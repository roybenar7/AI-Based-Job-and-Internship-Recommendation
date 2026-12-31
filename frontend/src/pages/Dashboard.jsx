import { Link } from 'react-router-dom';
import OpportunityCard from '../components/cards/OpportunityCard.jsx';
import { student, activity } from '../data/sampleStudents.js';
import { internships } from '../data/sampleInternships.js';
import { jobs } from '../data/sampleJobs.js';

export default function Dashboard() {
  return (
    <>
      <h1>Welcome, {student.name}</h1>
      <p className="muted">{student.course}, {student.year}, {student.college}. Sample data.</p>

      <div className="grid stats">
        <div className="card"><strong>{student.applications}</strong>Total applications</div>
        <div className="card"><strong>{jobs.length}</strong>Recommended jobs</div>
        <div className="card">
          <strong>{student.completion}%</strong>Profile completion
          <progress value={student.completion} max="100" />
          <Link to="/profile">Complete profile</Link>
        </div>
      </div>

      <h2>Recommended internships</h2>
      <div className="grid">{internships.map((item) => <OpportunityCard key={item.id} item={item} />)}</div>

      <h2>Recommended jobs</h2>
      <div className="grid">{jobs.map((item) => <OpportunityCard key={item.id} item={item} />)}</div>

      <h2>Recent activity</h2>
      <ul className="card">{activity.map((line) => <li key={line}>{line}</li>)}</ul>
    </>
  );
}
