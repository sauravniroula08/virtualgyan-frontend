import { useState, type FormEvent } from 'react'
import './App.css'
import { login } from './services/authApi'

function Login() {
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'error' | 'success'>('error')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')
    setIsSubmitting(true)

    const formData = new FormData(event.currentTarget)
    const username = String(formData.get('username') ?? '')
    const password = String(formData.get('password') ?? '')
    const remember = formData.get('remember') === 'on'

    try {
      const user = await login(username, password, remember)
      setMessage(`Signed in successfully as ${user.username} (${user.role}).`)
      setMessageType('success')
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to sign in.')
      setMessageType('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="sign-in-page">
      <div className="sign-in-content">
        <header className="brand-header">
          <div className="brand-icon" aria-hidden="true">
            <span className="material-symbols-outlined">school</span>
          </div>
          <div className="brand-copy">
            <h1>Virtual Gyan Nepal</h1>
            <p>Web-Based Student Management System</p>
          </div>
        </header>

        <section className="sign-in-card" aria-labelledby="sign-in-title">
          <div className="card-heading">
            <h2 id="sign-in-title">Sign in to your portal</h2>
            <p>Enter your institutional credentials provided by your school administrator.</p>
          </div>

          <form className="sign-in-form" onSubmit={handleSubmit}>
            <label className="field">
              <span className="field-label">Username or email</span>
              <span className="input-wrapper">
                <span className="material-symbols-outlined input-icon" aria-hidden="true">
                  person
                </span>
                <input
                  type="text"
                  name="username"
                  placeholder="name@example.com"
                  autoComplete="username"
                  required
                />
              </span>
            </label>

            <label className="field">
              <span className="field-label">Password</span>
              <span className="input-wrapper">
                <span className="material-symbols-outlined input-icon" aria-hidden="true">
                  lock
                </span>
                <input
                  type={passwordVisible ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />
                <button
                  className="visibility-button"
                  type="button"
                  onClick={() => setPasswordVisible((visible) => !visible)}
                  aria-label={passwordVisible ? 'Hide password' : 'Show password'}
                  aria-pressed={passwordVisible}
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {passwordVisible ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </span>
            </label>

            <div className="form-options">
              <label className="remember-option">
                <input type="checkbox" name="remember" defaultChecked />
                <span>Remember me</span>
              </label>
              <a className="forgot-link" href="#forgot-password">
                Forgot password?
              </a>
            </div>

            <button className="sign-in-button" type="submit" disabled={isSubmitting}>
              <span>{isSubmitting ? 'Signing in…' : 'Sign In'}</span>
              <span className="material-symbols-outlined" aria-hidden="true">
                {isSubmitting ? 'progress_activity' : 'arrow_forward'}
              </span>
            </button>
            {message && (
              <p className={`form-message form-message--${messageType}`} role="status">
                {message}
              </p>
            )}
          </form>

          <div className="account-notice">
            <span className="material-symbols-outlined" aria-hidden="true">
              info
            </span>
            <p>Accounts are issued by school administration. Public registration is disabled.</p>
          </div>
        </section>

        <footer className="page-footer">
          <p>Virtual Gyan Nepal · Demo Academic Environment (2083 BS)</p>
        </footer>
      </div>
    </main>
  )
}

export default Login
