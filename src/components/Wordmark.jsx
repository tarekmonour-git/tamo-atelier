// The TAMO wordmark as inline paths, so it always takes the surrounding text colour.
export const WORDMARK_VIEWBOX = { w: 620, h: 120 };

export const WORDMARK_PATHS = [
  'M0 0H124V22H0Z',
  'M49 30H75V120H49Z',
  'M194 0H222L278 120H250L208 28L166 120H138Z',
  'M184 98H252L260 120H175Z',
  'M306 0H334L383 74L432 0H460V120H434V42L393 102H373L332 42V120H306Z',
  'M551 0H530C506 0 492 14 492 38V82C492 106 506 120 530 120H551V98H532C521 98 516 92 516 80V40C516 28 521 22 532 22H551V0Z',
  'M561 0H582C606 0 620 14 620 38V82C620 106 606 120 582 120H561V98H580C591 98 596 92 596 80V40C596 28 591 22 580 22H561V0Z',
];

export default function Wordmark({ className = '', title = 'TAMO' }) {
  return (
    <svg viewBox="0 0 620 120" className={className} role="img" aria-label={title} fill="currentColor">
      {WORDMARK_PATHS.map((d) => <path key={d} d={d} />)}
    </svg>
  );
}
