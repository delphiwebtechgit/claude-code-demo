import './Loader.css'

export default function Loader({ text = 'Loading...' }) {
  return (
    <div className="loader" role="status" aria-label={text}>
      <span className="loader__dot" />
      <span className="loader__dot" />
      <span className="loader__dot" />
    </div>
  )
}
