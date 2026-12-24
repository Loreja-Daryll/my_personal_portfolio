import { STRIP_TOOLS } from '../data/content';

// The list is printed twice so the loop has no visible jump.
export default function ToolsStrip() {
  return (
    <section className="strip" aria-label="Tools I work with">
      <strong>Tools I work with</strong>
      <p className="sr-only">{STRIP_TOOLS.join(', ')}</p>
      <div className="strip-window" aria-hidden="true">
        <div className="strip-track">
          {[...STRIP_TOOLS, ...STRIP_TOOLS].map((tool, i) => <span key={i}>{tool}</span>)}
        </div>
      </div>
    </section>
  );
}
