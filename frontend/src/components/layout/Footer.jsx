import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__copy">
          Built with React + Vite · Served by Nginx · Deployed via Docker
        </p>
        <p className="footer__copy footer__copy--dim">
          © {new Date().getFullYear()} delphiwebtechgit
        </p>
      </div>
    </footer>
  )
}
