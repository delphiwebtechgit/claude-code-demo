import { useProjects } from '../../hooks/useProjects'
import ProjectCard from '../ui/ProjectCard'
import SectionHeader from '../ui/SectionHeader'
import Loader from '../ui/Loader'
import './Projects.css'

export default function Projects() {
  const { projects, loading, error } = useProjects()

  return (
    <section id="projects" className="projects section">
      <div className="section__inner">
        <SectionHeader
          title="Projects"
          subtitle="Things I've built and shipped"
        />

        {loading && <Loader />}
        {error   && <p className="section__error">Failed to load projects.</p>}

        {!loading && !error && (
          <div className="projects__grid">
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
