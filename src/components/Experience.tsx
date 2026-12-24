import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { JOB_GROUPS, type Job } from '../data/content';
import { reveal } from '../hooks/reveal';
import Fold from './Fold';

function JobRow({ job, open, onToggle }: { job: Job; open: boolean; onToggle: () => void }) {
  const id = `job-${job.initials}`;
  return (
    <div className={open ? 'job is-open' : 'job'}>
      <h4>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={onToggle}>
          <span className="job-tile" style={{ background: job.color }} aria-hidden="true">{job.initials}</span>
          <span className="job-text">
            <span className="job-role">{job.role}</span>
            <span className="job-company">{job.company}</span>
          </span>
          <span className="job-dates">{job.dates}</span>
          <ChevronDown className="chevron" size={20} aria-hidden="true" />
        </button>
      </h4>
      <Fold id={id} open={open}>
        <ul>
          {job.points.map((point) => <li key={point}>{point}</li>)}
        </ul>
      </Fold>
    </div>
  );
}

export default function Experience() {
  const [openGroups, setOpenGroups] = useState(() => JOB_GROUPS.filter((g) => g.startsOpen).map((g) => g.name));
  const [openJob, setOpenJob] = useState('');

  const toggleGroup = (name: string) =>
    setOpenGroups((now) => (now.includes(name) ? now.filter((n) => n !== name) : [...now, name]));

  return (
    <section id="experience" className="section split">
      <div className="split-side">
        <h2>Where I've <span className="serif">worked</span></h2>
        <p>Remote support for businesses in the US and Australia since 2020.</p>
        <p className="strong">The common thread: organized admin, clean records and better systems.</p>
      </div>
      <div className="split-main job-groups">
        {JOB_GROUPS.map((group, i) => {
          const open = openGroups.includes(group.name);
          return (
            <div key={group.name} ref={reveal} className="job-group surface">
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`job-group-${i}`}
                  onClick={() => toggleGroup(group.name)}
                >
                  <span>
                    <span className="job-group-name">{group.name} <em>({group.jobs.length})</em></span>
                    <span className="job-group-summary">{group.summary}</span>
                  </span>
                  <ChevronDown className="chevron" size={26} aria-hidden="true" />
                </button>
              </h3>
              <Fold id={`job-group-${i}`} open={open}>
                {group.jobs.map((job) => (
                  <JobRow
                    key={job.initials}
                    job={job}
                    open={open && openJob === job.initials}
                    onToggle={() => setOpenJob(openJob === job.initials ? '' : job.initials)}
                  />
                ))}
              </Fold>
            </div>
          );
        })}
      </div>
    </section>
  );
}
