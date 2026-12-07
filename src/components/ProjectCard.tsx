import { projectPresentation } from '../data/projectPresentation'
import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'

export default function ProjectCard({ project }: { project: Project }) {
  const { home } = project
  const presentation = projectPresentation(project)
  const featured = home.group === 'featured'
  const titleId = `project-${project.slug}-title`

  return (
    <article className={`project-card ${featured ? 'project-card-featured' : 'project-card-compact'}`} aria-labelledby={titleId}>
      <div className="project-intro">
        <div className="project-card-top">
          <p className="project-name"><span aria-hidden="true">{project.order} · </span>{project.name}</p>
          {project.status && <span className="status-badge">{project.status}</span>}
        </div>
        <h3 id={titleId}>{presentation.headline}</h3>
        <p className="project-subtitle">{presentation.service}</p>
        <p className="project-architecture-summary">{project.subtitle}</p>
        <div className="tags" aria-label={`${project.name} 핵심 기술`}>
          {project.tags.slice(0, 5).map((tag) => <span key={tag}>{tag}</span>)}
        </div>
      </div>

      <div className="project-details">
        <dl className="project-role">
          <dt>담당 역할</dt>
          <dd>{home.role}</dd>
        </dl>
        <div className="project-results">
          <h4>프로젝트 주요 결과</h4>
          <ul>
            {home.results.map((result) => (
              <li key={result.text}>

                <span>{result.scope === 'MY' ? '개인 · ' : '팀 · '}</span><span>{result.text}</span>
              </li>
            ))}
          </ul>
          {home.note && <p className="implementation-scope">{home.note}</p>}
        </div>
        <Link className="text-link project-case-link" to={`/projects/${project.slug}`} aria-label={`${project.name} · ${home.linkLabel}`}>
          {home.linkLabel} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  )
}
