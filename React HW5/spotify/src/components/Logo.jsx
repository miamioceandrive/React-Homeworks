import './Logo.css'

function Logo() {
  return (
    <a className="logo" href="/" aria-label="Spotify">
      <svg className="logo__icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="12" fill="currentColor" />
        <g fill="none" stroke="var(--bg)" strokeLinecap="round">
          <path d="M5.5 9.2c4.3-1.3 9-1 12.8 1" strokeWidth="2" />
          <path d="M6.2 12.6c3.6-1 7.4-.7 10.6 1" strokeWidth="1.7" />
          <path d="M6.8 15.8c2.9-.8 5.8-.5 8.4.9" strokeWidth="1.4" />
        </g>
      </svg>
      <span className="logo__text">Spotify</span>
    </a>
  )
}

export default Logo
