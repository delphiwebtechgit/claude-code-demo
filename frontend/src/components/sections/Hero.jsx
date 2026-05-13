import { useProfile } from '../../hooks/useProfile'
import Loader from '../ui/Loader'
import './Hero.css'

export default function Hero() {
  const { profile, loading } = useProfile()

  if (loading) return <section id="about" className="hero"><Loader /></section>

  return (
    <section id="about" className="hero">
      <div className="hero__inner">
        <div className="hero__text reveal">
          <p className="hero__greeting">Hi, I'm</p>
          <h1 className="hero__name">{profile.name}</h1>
          <p className="hero__tagline">{profile.tagline}</p>
          <p className="hero__bio">{profile.bio}</p>
          {profile.location && (
            <p className="hero__location">
              <span aria-hidden="true">📍</span> {profile.location}
            </p>
          )}

          <div className="hero__actions">
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                GitHub
              </a>
            )}
            <a href="#contact" className="btn btn--outline">
              Get in touch
            </a>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} download className="btn btn--outline">
                Resume
              </a>
            )}
          </div>
        </div>

        <div className="hero__avatar-wrap reveal" style={{ transitionDelay: '0.15s' }}>
          {profile.avatar ? (
            <img src={profile.avatar} alt={profile.name} className="hero__avatar" />
          ) : (
            <div className="hero__avatar-placeholder" aria-hidden="true">
              <span>{profile.name.slice(0, 2).toUpperCase()}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
