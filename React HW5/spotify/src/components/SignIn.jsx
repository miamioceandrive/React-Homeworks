import { AppleIcon, GoogleIcon, XIcon } from './icons.jsx'
import './SignIn.css'

const providers = [
  { id: 'apple', label: 'Apple', Icon: AppleIcon },
  { id: 'google', label: 'Google', Icon: GoogleIcon },
  { id: 'x', label: 'X', Icon: XIcon },
]

function SignIn({ onSelect }) {
  return (
    <section className="sign-in">
      <p className="sign-in__label">
        Sign in
        <br />
        with
      </p>
      <div className="sign-in__providers">
        {providers.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            className="sign-in__button"
            aria-label={`Sign in with ${label}`}
            onClick={() => onSelect?.(id)}
          >
            <Icon />
          </button>
        ))}
      </div>
    </section>
  )
}

export default SignIn
