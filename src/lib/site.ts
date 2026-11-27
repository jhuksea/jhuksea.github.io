import site from '../data/site.json';
import events from '../data/events.json';

export { site, events };

// The join buttons open the interest form once `joinUrl` is set in
// src/data/site.json. Until then they open a prefilled email to the group.
const mailBody = [
  `Hi ${site.name},`,
  '',
  `Please add me to the ${site.term} interest list.`,
  '',
  'Name:',
  'Year and program:',
  'Major or field:',
].join('\n');

const mailHref = `mailto:${site.email}?subject=${encodeURIComponent(`${site.term} interest list`)}&body=${encodeURIComponent(mailBody)}`;

export const hasForm = site.joinUrl.trim() !== '';
export const joinHref = hasForm ? site.joinUrl : mailHref;
export const joinNote = hasForm ? 'Opens the interest form.' : `Opens an email to ${site.email}.`;

export const nav = [
  { href: '/#about', label: 'About', key: 'about' },
  { href: '/events/', label: 'Events', key: 'events' },
  { href: '/#ksea', label: 'KSEA', key: 'ksea' },
  { href: '/#board', label: 'Board', key: 'board' },
];

// "2027-01-28" becomes "Thu, Jan 28".
export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));

const numberWords = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
export const eventCount = numberWords[events.length] ?? String(events.length);
