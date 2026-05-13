import './SectionHeader.css'

export default function SectionHeader({ title, subtitle }) {
  return (
    <div className="section-header reveal">
      <h2 className="section-header__title">{title}</h2>
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
      <span className="section-header__line" aria-hidden="true" />
    </div>
  )
}
