import { RESULTS } from '../data/content';
import { reveal } from '../hooks/reveal';

export default function Results() {
  return (
    <section id="results" className="section results-section">
      <h2>Proof behind <span className="serif">the skills</span></h2>
      <div ref={reveal} className="results surface">
        {RESULTS.map((result) => (
          <div key={result.figure} className="result">
            <div className="result-figure" style={{ color: result.color }}>{result.figure}</div>
            <h3>{result.title}</h3>
            <p>{result.text}</p>
            <p className="result-source">{result.source}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
