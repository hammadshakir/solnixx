import { courses } from '@/data/courses';

const build = ['Web applications', 'Custom software', 'Databases', 'Automation'];
const teach = courses.map((c) => c.name);
const FIRST = 392; // y position of the first label
const STEP = 38;

const endOf = (items) => FIRST + (items.length - 1) * STEP;

function Branch({ title, items, x }) {
  return (
    <>
      <text className="col" x={x + 18} y="352">{title}</text>
      {items.map((item, i) => {
        const y = FIRST + i * STEP;
        return (
          <g key={item} className="stop" style={{ '--d': `${(1 + i * 0.12).toFixed(2)}s` }}>
            <circle className="node" cx={x} cy={y} r="5.5" />
            <text x={x + 18} y={y + 6}>{item}</text>
          </g>
        );
      })}
    </>
  );
}

// The logo's circuit lines, carried on into what Solnixx builds and teaches.
export default function Circuit() {
  return (
    <svg className="circuit" viewBox={`0 0 440 ${endOf(teach) + 26}`} aria-hidden="true">
      <image href="/images/mark-light.webp" x="76" y="6" width="288" height="240" />
      <path className="trace" d={`M205 236V270L180 295H62L38 319V${endOf(build)}`} />
      <path className="trace" d={`M238 236V${endOf(teach)}`} />
      <Branch title="We build" items={build} x={38} />
      <Branch title="We teach" items={teach} x={238} />
    </svg>
  );
}
