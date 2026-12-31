// A simple skill-overlap count, NOT AI. Replace with the AI service results later.
export function matchListing(item, profile) {
  const mine = [profile.languages, profile.frontend, profile.backend, profile.database, profile.otherSkills]
    .join(',').toLowerCase().split(',').map((s) => s.trim());
  const has = (skill) => mine.some((s) => s === skill.toLowerCase() || s.startsWith(`${skill.toLowerCase()} `));
  const matching = item.skills.filter(has);
  const missing = item.skills.filter((s) => !has(s));
  const reasons = [`Your profile lists ${matching.length} of ${item.skills.length} required skills.`];
  if ([item.location, item.mode].includes(profile.preferredLocation)) reasons.push('It fits your preferred location.');
  return { ...item, matching, missing, reasons, score: Math.round((matching.length / item.skills.length) * 100) };
}
