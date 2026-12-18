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
          <span className="brand-icon"><Icon name="school" /></span>
          <h1>Virtual Gyan Nepal</h1>
          <p>Web-Based Student Management System</p>
        </header>
        <section className="login-card">
          <div className="section-heading">
            <h2>Administrator Portal Sign In</h2>
            <p>Enter your administrator credentials to access the portal.</p>
          </div>
          <form className="login-form" onSubmit={submit}>
            <label className="form-field"><span>Email address</span><span className="field-control">
              <Icon name="mail" /><input type="email" name="email" placeholder="name@example.com" autoComplete="username" required />
            </span></label>
            <label className="form-field"><span>Password</span><span className="field-control">
              <Icon name="lock" /><input type={passwordVisible ? 'text' : 'password'} name="password" placeholder="Enter your password" autoComplete="current-password" required />
              <button type="button" className="visibility-button" onClick={() => setPasswordVisible((visible) => !visible)} aria-label={passwordVisible ? 'Hide password' : 'Show password'}>{<Icon name={passwordVisible ? 'visibility_off' : 'visibility'} />}</button>
            </span></label>
            <label className="remember-option"><input type="checkbox" name="remember" defaultChecked /><span>Remember me</span></label>
            <button type="submit" className="button button-primary login-submit" disabled={submitting}>
              {submitting ? 'Signing in…' : 'Sign In'} <Icon name={submitting ? 'progress_activity' : 'arrow_forward'} />
            </button>
            {error && <div className="alert-error" role="alert"><Icon name="error" /><span>{error}</span></div>}
          </form>
          <div className="account-notice"><Icon name="info" /><p>Accounts are issued by school administration. Public registration is disabled.</p></div>
        </section>
        <footer className="login-footer">Virtual Gyan Nepal · Demo Academic Environment (2083 BS)</footer>
      </div>
    </main>
  )
}
