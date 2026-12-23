// Every file in ./days is picked up automatically at build time.
// Adding a lesson means adding one JSON file; no code changes are needed.
const modules = import.meta.glob('./days/*.json', { eager: true, import: 'default' });

export const days = Object.values(modules).sort((a, b) => a.day - b.day);

export function getDay(number) {
  return days.find((d) => d.day === number);
}

export function formatDate(isoDate, style = 'long') {
  if (!isoDate) return '';
  const date = new Date(`${isoDate}T00:00:00Z`);
  const options =
    style === 'short'
      ? { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }
      : { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' };
  return new Intl.DateTimeFormat('en-GB', options).format(date);
}

// Word sections, such as Animals: one file each in src/data/sections.
const sectionModules = import.meta.glob('./sections/*.json', { eager: true, import: 'default' });
export const sections = Object.entries(sectionModules)
  .map(([path, data]) => ({ id: path.match(/([a-z-]+)\.json$/)[1], ...data }))
  .sort((a, b) => a.title.localeCompare(b.title));

export function getSection(id) {
  return sections.find((s) => s.id === id) || null;
}
