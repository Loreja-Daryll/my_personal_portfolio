import { TOOL_GROUPS } from '../data/content';
import { reveal } from '../hooks/reveal';

const JOURNEY = [
  {
    title: 'Accountancy',
    lines: ['Bachelor of Science in Accountancy', 'Divine Word College, Legazpi, Albay, Philippines'],
    when: '2015 – 2020',
  },
  {
    title: 'Operations',
    lines: ['Admin, bookkeeping and client service for businesses in the US and Australia.'],
    when: 'Since 2020',
  },
  {
    title: 'AI',
    lines: ['Automated follow-ups, smart systems and AI video, built into the everyday work.'],
    when: 'Now',
  },
];

export default function About() {
  return (
    <section id="about" className="section about">
      <div ref={reveal} className="about-intro">
        <h2>About <span className="serif">me</span></h2>
        <div>
          <p className="about-statement">
            An accountancy graduate who moved into operations, then into AI.
          </p>
          <p className="lead">
            I combine hands-on support with better processes, smart systems and automation.
          </p>
        </div>
      </div>

      <div ref={reveal}>
        <ol className="journey">
          {JOURNEY.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              {step.lines.map((line) => <p key={line}>{line}</p>)}
              <p className="journey-when">{step.when}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="tool-groups">
        {TOOL_GROUPS.map((group) => (
          <div key={group.name} ref={reveal} className="tool-group surface spot">
            <h3>{group.name}</h3>
            <ul className="chips">
              {group.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
