import { MessageCircle, MessageSquareText, PhoneCall, UserPlus } from 'lucide-react';
import workflow from '../assets/images/workflow.webp';
import { WORKFLOW_STEPS } from '../data/content';
import { reveal } from '../hooks/reveal';

// One icon per step, in the same order as WORKFLOW_STEPS.
const ICONS = [UserPlus, MessageCircle, MessageSquareText, MessageSquareText, PhoneCall];

export default function Workflow() {
  return (
    <section id="workflow" className="section workflow">
      <div className="workflow-text">
        <h2>How I keep leads <span className="serif">from going cold</span></h2>
        <p className="lead">
          A follow-up workflow I built in GoHighLevel. Every new Facebook lead gets a quick response,
          and the messages stop as soon as they reply.
        </p>
        <ol className="steps">
          {WORKFLOW_STEPS.map((step, i) => {
            const Icon = ICONS[i] ?? MessageCircle;
            return (
              <li key={step.when}>
                <span className="step-icon" aria-hidden="true"><Icon size={19} /></span>
                <div>
                  <h3>{step.when}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <div ref={reveal} className="workflow-window">
        <span className="window-bar" aria-hidden="true"><i /><i /><i /><span>GoHighLevel</span></span>
        <img
          src={workflow}
          width={810}
          height={1335}
          loading="lazy"
          alt="Part of the GoHighLevel workflow: Messenger, Instagram and SMS steps, each with a wait and a branch that ends when the contact replies"
        />
      </div>
    </section>
  );
}
