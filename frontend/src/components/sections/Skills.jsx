import { useSkills } from '../../hooks/useSkills'
import SkillBadge from '../ui/SkillBadge'
import SectionHeader from '../ui/SectionHeader'
import Loader from '../ui/Loader'
import './Skills.css'

export default function Skills() {
  const { skills, loading, error } = useSkills()

  return (
    <section id="skills" className="skills section">
      <div className="section__inner">
        <SectionHeader
          title="Skills"
          subtitle="Languages, frameworks, and tools I work with"
        />

        {loading && <Loader />}
        {error   && <p className="section__error">Failed to load skills.</p>}

        {!loading && !error && skills && (
          <div className="skills__categories">
            {skills.categories.map((cat, i) => (
              <div key={cat.name} className="skills__category reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
                <h3 className="skills__category-name">{cat.name}</h3>
                <div className="skills__badges">
                  {cat.skills.map(s => <SkillBadge key={s} name={s} />)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
