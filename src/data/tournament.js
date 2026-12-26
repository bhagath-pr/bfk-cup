// Sample tournament data for BFK Cup.
// Replace these placeholders with your real teams, dates, scores, venue, and photos.

export const TOURNAMENT = {
  name: 'BFK Cup',
  edition: '2026 Season',
  tagline: 'Community football, weekend intensity, zero egos.',
  subtitle:
    'An amateur knockout and group-stage tournament bringing local squads together for a weekend of sharp passes, loud touchlines, and fair play.',
  dates: 'Sample: 14–15 March 2026',
  venue: 'Sample: Community Turf Ground, Main Park',
  format: '7-a-side · 8 Teams',
  registrationEmail: 'hello@bfkcup.example',
  socialHandle: '@bfkcup',
}

export const STATS = [
  { value: '8', label: 'Local Teams' },
  { value: '15', label: 'Total Matches' },
  { value: '7v7', label: 'Match Format' },
  { value: '2 Days', label: 'Weekend Cup' },
]

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Grassroots Spirit',
    description:
      'Built for friends, neighborhoods, and weekend regulars who love competitive football played with mutual respect.',
  },
  {
    title: 'Fast 7-a-Side Format',
    description:
      'Compact pitches, rolling substitutions, and 25-minute halves keep every match lively from the first whistle.',
  },
  {
    title: 'Match-Day Glimpses',
    description:
      'From pre-match huddles to last-minute saves, we capture and share moments from every round right here.',
  },
]

export const FIXTURES = [
  {
    id: 'm1',
    stage: 'Group Stage',
    group: 'Group A',
    day: 'Sat · 08:30',
    home: 'Northside Rovers',
    away: 'Canal United',
    score: '2 – 1',
    status: 'final',
    pitch: 'Pitch 1',
  },
  {
    id: 'm2',
    stage: 'Group Stage',
    group: 'Group A',
    day: 'Sat · 09:30',
    home: 'Pinewood FC',
    away: 'Harbor Athletic',
    score: '1 – 1',
    status: 'final',
    pitch: 'Pitch 2',
  },
  {
    id: 'm3',
    stage: 'Group Stage',
    group: 'Group B',
    day: 'Sat · 10:30',
    home: 'Eastgate XI',
    away: 'Meadows SC',
    score: '3 – 0',
    status: 'final',
    pitch: 'Pitch 1',
  },
  {
    id: 'm4',
    stage: 'Group Stage',
    group: 'Group B',
    day: 'Sat · 11:30',
    home: 'Bridge Wanderers',
    away: 'Cedar Boys',
    score: '2 – 2',
    status: 'final',
    pitch: 'Pitch 2',
  },
  {
    id: 'm5',
    stage: 'Group Stage',
    group: 'Group A',
    day: 'Sat · 16:00',
    home: 'Northside Rovers',
    away: 'Pinewood FC',
    score: null,
    status: 'upcoming',
    pitch: 'Pitch 1',
  },
  {
    id: 'm6',
    stage: 'Group Stage',
    group: 'Group B',
    day: 'Sat · 17:00',
    home: 'Eastgate XI',
    away: 'Bridge Wanderers',
    score: null,
    status: 'upcoming',
    pitch: 'Pitch 1',
  },
  {
    id: 'm7',
    stage: 'Knockouts',
    group: 'Semi-Final 1',
    day: 'Sun · 14:30',
    home: 'Winner Group A',
    away: 'Runner-up Group B',
    score: null,
    status: 'upcoming',
    pitch: 'Pitch 1',
  },
  {
    id: 'm8',
    stage: 'Knockouts',
    group: 'Final',
    day: 'Sun · 18:00',
    home: 'Winner SF 1',
    away: 'Winner SF 2',
    score: null,
    status: 'upcoming',
    pitch: 'Main Pitch',
  },
]

export const STANDINGS = {
  'Group A': [
    { team: 'Northside Rovers', p: 1, w: 1, d: 0, l: 0, gd: '+1', pts: 3 },
    { team: 'Harbor Athletic', p: 1, w: 0, d: 1, l: 0, gd: '0', pts: 1 },
    { team: 'Pinewood FC', p: 1, w: 0, d: 1, l: 0, gd: '0', pts: 1 },
    { team: 'Canal United', p: 1, w: 0, d: 0, l: 1, gd: '-1', pts: 0 },
  ],
  'Group B': [
    { team: 'Eastgate XI', p: 1, w: 1, d: 0, l: 0, gd: '+3', pts: 3 },
    { team: 'Bridge Wanderers', p: 1, w: 0, d: 1, l: 0, gd: '0', pts: 1 },
    { team: 'Cedar Boys', p: 1, w: 0, d: 1, l: 0, gd: '0', pts: 1 },
    { team: 'Meadows SC', p: 1, w: 0, d: 0, l: 1, gd: '-3', pts: 0 },
  ],
}

export const GLIMPSES = [
  {
    id: 'g1',
    src: '/images/glimpse-action.jpg',
    title: 'Full Stretch Finish',
    tag: 'Match Day',
    caption: 'Late-afternoon strike on Pitch 1 as the keeper dives low to close the angle.',
  },
  {
    id: 'g2',
    src: '/images/glimpse-huddle.jpg',
    title: 'Before Kick-Off',
    tag: 'Team Spirit',
    caption: 'Quiet focus and a quick word in the huddle before the opening whistle.',
  },
  {
    id: 'g3',
    src: '/images/glimpse-crowd.jpg',
    title: 'Along the Touchline',
    tag: 'Community',
    caption: 'Friends, neighbors, and folding chairs lining the grass from morning till dusk.',
  },
  {
    id: 'g4',
    src: '/images/glimpse-trophy.jpg',
    title: 'Silverware Waiting',
    tag: 'Finals Night',
    caption: 'Floodlights humming above the turf ahead of the weekend final.',
  },
]

export const INFO_ITEMS = [
  {
    label: 'Match Format',
    details: [
      '7 players on pitch per team, up to 12 registered in a squad.',
      'Group stage: 20 min each way · Knockouts: 25 min each way.',
      'Rolling substitutions permitted during stoppages.',
    ],
  },
  {
    label: 'Venue & Arrival',
    details: [
      'Sample Venue: Community Turf Ground, Main Park.',
      'Teams should check in 30 minutes before scheduled kick-off.',
      'Turf trainers or moulded studs recommended; shin guards required.',
    ],
  },
  {
    label: 'Contact & Updates',
    details: [
      'Organizer email: hello@bfkcup.example',
      'Match updates & photo drops: @bfkcup',
      'Want to register a squad or volunteer? Reach out before the draw.',
    ],
  },
]
