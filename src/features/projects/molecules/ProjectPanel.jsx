import {ChevronRight, Lock} from 'lucide-react';
import TechList from '../../../components/ui/TechList';
import ProjectLink from '../atoms/ProjectLink';
import VersionTabs from '../atoms/VersionTabs';
import useActiveTab from '../hooks/useActiveTab';
import {projectVersion} from '../utils/projectSummary';
import ProjectMedia from './ProjectMedia';

const styles = {
  layout: 'grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-start md:gap-8',
  media: 'min-w-0',
  meta: 'mb-3 font-mono text-xs text-fog',
  context: 'text-accent',
  title: 'font-display text-2xl leading-tight font-extrabold md:text-3xl',
  description: 'mt-3 leading-relaxed text-fog',
  highlights: 'mt-4 space-y-2 text-sm',
  highlight: 'flex items-start gap-2',
  bullet: 'mt-0.5 shrink-0 text-signal',
  tags: 'mt-5',
  links: 'mt-6 flex flex-wrap items-center gap-5 text-sm font-semibold',
  privateCode: 'inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 font-mono text-[11px] font-normal text-fog',
};

const bulletSize = 16;
const lockSize = 12;
const metaSeparator = ' · ';

function ProjectPanel({project}) {
  const {activeTab, selectTab} = useActiveTab();
  const shown = projectVersion(project, activeTab);
  return (
    <article className={styles.layout}>
      <div>
        {project.versions && <VersionTabs versions={project.versions} activeIndex={activeTab} onSelect={selectTab} />}
        <p className={styles.meta}>
          <span className={styles.context}>{shown.context}</span>
          {metaSeparator}
          {shown.kind}
        </p>
        <h3 className={styles.title}>{shown.title}</h3>
        <p className={styles.description}>{shown.description}</p>
        <ul className={styles.highlights}>
          {shown.highlights.map((highlight) => (
            <li key={highlight} className={styles.highlight}>
              <ChevronRight size={bulletSize} className={styles.bullet} />
              {highlight}
            </li>
          ))}
        </ul>
        <TechList items={shown.tags} className={styles.tags} />
        <div className={styles.links}>
          {shown.links.map((link) => <ProjectLink key={link.href} href={link.href} label={link.label} />)}
          {shown.isPrivateCode && (
            <span className={styles.privateCode}>
              <Lock size={lockSize} aria-hidden="true" />
              Código privado
            </span>
          )}
        </div>
      </div>
      <div className={styles.media}>
        <ProjectMedia key={`${shown.title}-${activeTab}`} blocks={shown.media} title={shown.title} />
      </div>
    </article>
  );
}

export default ProjectPanel;
