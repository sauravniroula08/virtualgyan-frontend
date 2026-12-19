import { useState, type FormEvent } from 'react'
import '../../App.css'
import { Icon } from '../../components/AdminPrimitives'
import { login } from '../../services/authApi'

function StudentLoginPage() {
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
      const user = await login(username, password, remember, 'student')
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
    <main className="login-page">
      <div className="login-content">
        <header className="login-brand">
          <div className="login-logo-frame">
            <img className="login-logo" src="/college-logo.jpg" alt="Itahari International College" />
          </div>
          <span className="portal-badge"><Icon name="school" />Student Portal</span>
          <p>Web-Based Student Management System</p>
        </header>

        <section className="login-card" aria-labelledby="sign-in-title">
          <div className="section-heading">
            <h2 id="sign-in-title">Sign in to your portal</h2>
            <p>Enter your institutional credentials provided by your school administrator.</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <label className="form-field">
              <span>Username or email</span>
              <span className="field-control">
                <Icon name="person" />
                <input
                  type="text"
                  name="username"
                  placeholder="name@example.com"
                  autoComplete="username"
                  required
                />
              </span>
            </label>

            <label className="form-field">
              <span>Password</span>
              <span className="field-control">
                <Icon name="lock" />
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
                  <Icon name={passwordVisible ? 'visibility_off' : 'visibility'} />
                </button>
              </span>
            </label>

            <div className="login-form-options">
              <label className="remember-option">
                <input type="checkbox" name="remember" defaultChecked />
                <span>Remember me</span>
              </label>
              <a className="forgot-link" href="#forgot-password">
                Forgot password?
              </a>
            </div>

            <button className="button button-primary login-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in…' : 'Sign In'} <Icon name={isSubmitting ? 'progress_activity' : 'arrow_forward'} />
            </button>
            {message && (
              <p className={`login-feedback login-feedback--${messageType}`} role={messageType === 'error' ? 'alert' : 'status'}>
                {message}
              </p>
            )}
          </form>

          <div className="account-notice">
            <Icon name="info" />
            <p>Accounts are issued by school administration. Public registration is disabled.</p>
          </div>
        </section>

        <footer className="login-footer">Itahari International College · Demo Academic Environment (2083 BS)</footer>
      </div>
    </main>
  )
}

export default StudentLoginPage
