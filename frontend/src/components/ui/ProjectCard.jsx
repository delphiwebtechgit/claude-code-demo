import SkillBadge from './SkillBadge'
import './ProjectCard.css'

const STATUS_LABELS = { active: 'Live', wip: 'WIP', archived: 'Archived' }

export default function ProjectCard({ project }) {
  const { title, description, techStack, liveUrl, repoUrl, featured, status } = project

  return (
    <article className={`project-card reveal${featured ? ' project-card--featured' : ''}`}>
      <div className="project-card__header">
        <h3 className="project-card__title">{title}</h3>
        <span className={`project-card__status project-card__status--${status}`}>
          {STATUS_LABELS[status] || status}
        </span>
      </div>

      <p className="project-card__desc">{description}</p>

      <div className="project-card__stack">
        {techStack.map(t => <SkillBadge key={t} name={t} />)}
      </div>

      <div className="project-card__links">
        {repoUrl && (
          <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="project-card__link">
            GitHub
          </a>
        )}
        {liveUrl && (
          <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="project-card__link project-card__link--live">
            Live Demo
          </a>
        )}
      </div>
    </article>
  )
}
