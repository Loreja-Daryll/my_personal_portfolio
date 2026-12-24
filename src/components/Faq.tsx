import { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { FAQS } from '../data/content';
import { reveal } from '../hooks/reveal';
import Fold from './Fold';

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="section split faq">
      <div className="split-side">
        <h2>Questions <span className="serif">clients ask</span></h2>
        <a className="faq-link" href="#book">
          Ask me on a call <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>
      <div ref={reveal} className="split-main faq-list">
        {FAQS.map((faq, i) => (
          <div key={faq.question} className={open === i ? 'faq-item surface is-open' : 'faq-item surface'}>
            <h3>
              <button
                type="button"
                aria-expanded={open === i}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <span>{faq.question}</span>
                <span className="faq-sign" aria-hidden="true"><Plus size={19} /></span>
              </button>
            </h3>
            <Fold id={`faq-${i}`} open={open === i}>
              <p>{faq.answer}</p>
            </Fold>
          </div>
        ))}
      </div>
    </section>
  );
}
