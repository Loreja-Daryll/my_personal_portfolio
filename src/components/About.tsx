import { GraduationCap } from 'lucide-react';
import portrait from '../assets/images/portrait-about.webp';
import { TOOL_GROUPS } from '../data/content';
import { reveal } from '../hooks/reveal';

export default function About() {
  return (
    <section id="about" className="section about">
      <div ref={reveal} className="about-photo">
        <img src={portrait} alt="Sheena Laguerta in a black blazer" width={753} height={941} loading="lazy" />
      </div>
      <div className="about-text">
        <h2>About <span className="serif">me</span></h2>
        <p className="lead">
          An accountancy graduate who moved into operations, then into AI. I combine hands-on support
          with better processes, smart systems and automation.
        </p>
        <div className="education surface">
          <span className="step-icon" aria-hidden="true"><GraduationCap size={21} /></span>
          <div>
            <h3>Bachelor of Science in Accountancy</h3>
            <p>Divine Word College, Legazpi, Albay, Philippines<br />2015 – 2020</p>
          </div>
        </div>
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
