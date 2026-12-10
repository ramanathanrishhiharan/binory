export type PointId = 'do' | 'how' | 'made' | 'contact'

export type Point = {
  id: PointId
  /** Small label above the heading. */
  tag: string
  title: string
  text: string
}

export const POINTS: Point[] = [
  {
    id: 'do',
    tag: 'About',
    title: 'What they do',
    text: 'A clear headline that says what you do, in words a first-time visitor understands.',
  },
  {
    id: 'how',
    tag: 'Process',
    title: 'How they work',
    text: 'Simple steps, laid out so customers know what to expect.',
  },
  {
    id: 'made',
    tag: 'Work',
    title: 'What they’ve made',
    text: 'Your best work, shown with real details, so people can picture what they’d get.',
  },
  {
    id: 'contact',
    tag: 'Contact',
    title: 'How to reach them',
    text: 'One clear button. Visitors know exactly what to do next.',
  },
]

/** The sample words shown inside each illustration. */
export type Visual = {
  do: { kicker: string; headline: string }
  how: string[]
  made: { title: string; meta: string }[]
  contact: { title: string; meta?: string; cta: string; done: string }
}

// in VISUAL:


export const VISUAL: Visual = {
  do: { kicker: 'Welcome', headline: 'What you do, in one clear line.' },
  how: ['Tell us what you need', 'Get a clear quote', 'We get started'],
  made: [
    { title: 'Featured work', meta: 'Real details' },
    { title: 'Recent project', meta: 'Photos and results' },
    { title: 'Most popular', meta: 'What people ask for most' },
  ],
  contact: { title: 'Ready when you are', meta: 'We reply quickly', cta: 'Get in touch', done: 'Message sent' },
}

/** Panel colours, one per point. `--skel` is the colour of the ghosted placeholder shapes. */
export const PANEL: Record<PointId, { shell: string; glow?: boolean }> = {
  do: { shell: "bg-gradient-to-b from-sky to-sky-2 [--skel:rgba(255,255,255,0.6)]" },
  how: { shell: "bg-gradient-to-b from-lilac to-[#cdc7f5] [--skel:rgba(255,255,255,0.6)]" },
  made: { shell: "bg-gradient-to-b from-mint to-[#a7d9b2] [--skel:rgba(255,255,255,0.6)]" },
  contact: { shell: "bg-ink [--skel:rgba(255,255,255,0.09)]", glow: true },
};