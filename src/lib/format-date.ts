// Dates in frontmatter are UTC midnights: another time zone could shift the day.
const formatter = new Intl.DateTimeFormat('es', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

export function formatDate(date: Date): string {
  return formatter.format(date);
}
