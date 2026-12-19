import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/auth-context'
import { Icon } from '../../components/AdminPrimitives'
import { getErrorMessage } from '../../services/api'

export default function AdminLoginPage() {
  const { signIn, user, loading } = useAuth()
  const navigate = useNavigate()
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!loading && user?.role === 'admin') navigate('/admin', { replace: true })
  }, [loading, user, navigate])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    const form = new FormData(event.currentTarget)
    try {
      await signIn(String(form.get('email')), String(form.get('password')), form.get('remember') === 'on')
      navigate('/admin', { replace: true })
    } catch (reason) {
      setError(getErrorMessage(reason, 'Unable to sign in. Please try again.'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="login-page">
      <div className="login-content">
        <header className="login-brand">
          <div className="login-logo-frame">
            <img className="login-logo" src="/college-logo.jpg" alt="Itahari International College" />
          </div>
          <span className="portal-badge"><Icon name="admin_panel_settings" />Administrator Portal</span>
          <p>Student Management System</p>
        </header>
        <section className="login-card" aria-labelledby="admin-login-title">
          <div className="section-heading">
            <h2 id="admin-login-title">Administrator sign in</h2>
            <p>Sign in with your administrator credentials to manage students, faculty, academic records, and system settings.</p>
          </div>
          <form className="login-form" onSubmit={submit}>
            <label className="form-field"><span>Administrator ID or email</span><span className="field-control">
              <Icon name="shield_person" /><input type="text" name="email" placeholder="Enter your administrator ID or email" autoComplete="username" required />
            </span></label>
            <label className="form-field"><span>Password</span><span className="field-control">
              <Icon name="lock" /><input type={passwordVisible ? 'text' : 'password'} name="password" placeholder="Enter your password" autoComplete="current-password" required />
              <button type="button" className="visibility-button" onClick={() => setPasswordVisible((visible) => !visible)} aria-label={passwordVisible ? 'Hide password' : 'Show password'} aria-pressed={passwordVisible}><Icon name={passwordVisible ? 'visibility_off' : 'visibility'} /></button>
            </span></label>
            <div className="login-form-options">
              <label className="remember-option"><input type="checkbox" name="remember" defaultChecked /><span>Remember me</span></label>
              <a className="forgot-link" href="#forgot-password">Forgot password?</a>
            </div>
            <button type="submit" className="button button-primary login-submit" disabled={submitting}>
              {submitting ? 'Signing in…' : 'Sign In to Admin Portal'} <Icon name={submitting ? 'progress_activity' : 'arrow_forward'} />
            </button>
            {error && <div className="alert-error" role="alert"><Icon name="error" /><span>{error}</span></div>}
          </form>
          <div className="account-notice"><Icon name="info" /><p>Restricted to authorized college administrators.</p></div>
        </section>
        <footer className="login-footer">Itahari International College · Demo Academic Environment (2083 BS)</footer>
      </div>
    </main>
  )
}
