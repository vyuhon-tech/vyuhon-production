// Brand mappings for the "Formation" design system.
// Every discipline, category and stage gets a hue pair and a generative art kind.

export type ArtKind = 'orbit' | 'spark' | 'grid' | 'neural' | 'stack' | 'flow' | 'pulse' | 'field';

export interface Hue { c1: string; c2: string; bg: string; art: ArtKind }

export const PALETTE = {
  violet: '#9775FF',
  violetDeep: '#7B5CFF',
  blue: '#3B75FD',
  teal: '#29DCA4',
  amber: '#FFB02E',
  coral: '#FF6A55',
  night: '#0A0A12',
};

export const DISCIPLINE_HUES: Record<string, Hue> = {
  '01': { c1: '#9775FF', c2: '#3B75FD', bg: '#120d2e', art: 'orbit' },
  '02': { c1: '#29DCA4', c2: '#3B75FD', bg: '#06221c', art: 'spark' },
  '03': { c1: '#3B75FD', c2: '#9775FF', bg: '#0a1433', art: 'grid' },
  '04': { c1: '#FFB02E', c2: '#FF6A55', bg: '#2a1406', art: 'neural' },
  '05': { c1: '#7B5CFF', c2: '#29DCA4', bg: '#100c26', art: 'stack' },
  '06': { c1: '#FF6A55', c2: '#9775FF', bg: '#2a0d12', art: 'flow' },
  '07': { c1: '#29DCA4', c2: '#FFB02E', bg: '#062018', art: 'pulse' },
};

export const DISCIPLINE_TAGLINES: Record<string, string> = {
  '01': 'Turn ambition into an executable plan.',
  '02': 'From napkin sketch to market launch.',
  '03': 'Make complex systems feel effortless.',
  '04': 'Intelligence woven into the core.',
  '05': 'Code that ships, scales and lasts.',
  '06': 'Deployed, integrated, adopted.',
  '07': 'We stay — and it keeps improving.',
};

export const CATEGORY_HUES: Record<string, Hue> = {
  Strategy: { c1: '#9775FF', c2: '#3B75FD', bg: '#120d2e', art: 'orbit' },
  'AI & Data': { c1: '#29DCA4', c2: '#3B75FD', bg: '#06221c', art: 'neural' },
  Product: { c1: '#3B75FD', c2: '#29DCA4', bg: '#0a1433', art: 'spark' },
  'Experience Design': { c1: '#3B75FD', c2: '#9775FF', bg: '#0a1433', art: 'grid' },
  Engineering: { c1: '#FF6A55', c2: '#9775FF', bg: '#2a0d12', art: 'stack' },
  Advisory: { c1: '#FFB02E', c2: '#FF6A55', bg: '#2a1406', art: 'flow' },
  Regulation: { c1: '#FFB02E', c2: '#3B75FD', bg: '#1a1406', art: 'flow' },
  Security: { c1: '#9775FF', c2: '#29DCA4', bg: '#120d2e', art: 'grid' },
  Growth: { c1: '#FFB02E', c2: '#29DCA4', bg: '#2a1406', art: 'spark' },
  'Case Study': { c1: '#9775FF', c2: '#FFB02E', bg: '#1a0f2a', art: 'pulse' },
};

export const FALLBACK_HUE: Hue = { c1: '#9775FF', c2: '#29DCA4', bg: '#0A0A12', art: 'field' };

export const JOURNEY: { name: string; desc: string; hue: Hue }[] = [
  { name: 'Understand', desc: 'Deep discovery across business, data, and people to find the highest-leverage opportunities.', hue: { c1: '#9775FF', c2: '#3B75FD', bg: '#120d2e', art: 'field' } },
  { name: 'Discover', desc: "Research, stakeholder mapping, and technical assessment to define what's actually possible.", hue: { c1: '#3B75FD', c2: '#29DCA4', bg: '#0a1433', art: 'orbit' } },
  { name: 'Strategize', desc: 'A clear roadmap and prioritised initiatives executives can fund and teams can execute.', hue: { c1: '#9775FF', c2: '#FFB02E', bg: '#1a0f2a', art: 'spark' } },
  { name: 'Design', desc: 'UX research, product design, and design systems that make complex systems feel effortless.', hue: { c1: '#3B75FD', c2: '#9775FF', bg: '#0a1433', art: 'grid' } },
  { name: 'Build', desc: 'Full-stack engineering, AI integration, and QA — built to ship on time and stay maintainable.', hue: { c1: '#7B5CFF', c2: '#29DCA4', bg: '#100c26', art: 'stack' } },
  { name: 'Implement', desc: 'Enterprise systems deployed with the change management that makes adoption stick.', hue: { c1: '#FF6A55', c2: '#9775FF', bg: '#2a0d12', art: 'flow' } },
  { name: 'Adopt', desc: 'Training, feedback loops, and iteration so the technology gets used — not just installed.', hue: { c1: '#29DCA4', c2: '#3B75FD', bg: '#06221c', art: 'neural' } },
  { name: 'Optimize', desc: 'Continuous monitoring, model improvement, and performance tuning after go-live.', hue: { c1: '#FFB02E', c2: '#FF6A55', bg: '#2a1406', art: 'pulse' } },
  { name: 'Scale', desc: 'Expand across functions, geographies, and use cases with a team who knows your business.', hue: { c1: '#29DCA4', c2: '#FFB02E', bg: '#062018', art: 'field' } },
];
