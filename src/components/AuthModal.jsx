import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Cloud, LogOut, X } from 'lucide-react'
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { formatAuthError } from '../hooks/useAuth'
import { useOverlay } from '../hooks/useOverlay'

function GoogleMark() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
      <path
        fill="#4285F4"
        d="M21.8 12.23c0-.68-.06-1.36-.18-2.02H12v3.83h5.5a4.7 4.7 0 0 1-2.04 3.09v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.46Z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.76 0 5.07-.91 6.76-2.47l-3.3-2.56c-.91.61-2.08.98-3.46.98-2.66 0-4.92-1.8-5.73-4.21H2.86v2.64A10 10 0 0 0 12 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.27 13.74a6.03 6.03 0 0 1 0-3.48V7.62H2.86a10 10 0 0 0 0 8.76l3.41-2.64Z"
      />
      <path
        fill="#EA4335"
        d="M12 6.05c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.06 2.99 14.75 2 12 2a10 10 0 0 0-9.14 5.62l3.41 2.64C7.08 7.85 9.34 6.05 12 6.05Z"
      />
    </svg>
  )
}

function AuthDialog({ auth, onClose }) {
  const [mode, setMode] = useState('signin')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const switchMode = (next) => {
    setMode(next)
    setError('')
    setNotice('')
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setNotice('')
    setBusy(true)
    try {
      if (mode === 'signin') {
        await auth.signIn(email, password)
        onClose()
      } else if (mode === 'signup') {
        await auth.signUp(name, email, password)
        onClose()
      } else {
        await auth.resetPassword(email)
        setNotice('Password reset link sent. Check your email inbox.')
      }
    } catch (err) {
      setError(formatAuthError(err))
    } finally {
      setBusy(false)
    }
  }

  const onGoogle = async () => {
    setError('')
    setNotice('')
    setBusy(true)
    try {
      await auth.signInWithGoogle()
      onClose()
    } catch (err) {
      setError(formatAuthError(err))
    } finally {
      setBusy(false)
    }
  }

  const onSignOut = async () => {
    setBusy(true)
    try {
      await auth.logOut()
      onClose()
    } finally {
      setBusy(false)
    }
  }

  const initial = (auth.user?.displayName || auth.user?.email || 'V').slice(0, 1).toUpperCase()

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="vault-card relative z-10 w-full max-w-md p-6 text-[#231F1A] sm:p-8"
    >
      <div className="vault-rule flex items-start justify-between gap-4 border-b pb-4">
        <div>
          <p className="vault-label">
            {auth.user
              ? 'Archival Account'
              : !auth.enabled
                ? 'Offline Guest Mode'
                : mode === 'signup'
                  ? 'New Reader Pass'
                  : mode === 'reset'
                    ? 'Password Recovery'
                    : 'Reader Access'}
          </p>
          <h2 className="font-display mt-1 text-3xl font-normal text-[#231F1A]">
            {auth.user
              ? auth.user.displayName || 'Archive Member'
              : mode === 'signup'
                ? 'Create Account'
                : mode === 'reset'
                  ? 'Reset Password'
                  : 'Sign In'}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="vault-icon-btn h-8 w-8 shrink-0"
          aria-label="Close account modal"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {auth.user ? (
        <div className="mt-6 space-y-5">
          <div className="vault-rule flex items-center gap-4 border bg-[#ECE4D4]/55 p-4">
            <span className="font-display flex h-11 w-11 shrink-0 items-center justify-center border border-[#9A7B4F] bg-[#1D1A16] text-xl text-[#F5F0E6]">
              {initial}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="truncate text-sm font-medium text-[#231F1A]">
                  {auth.user.displayName || 'Archive Member'}
                </p>
                {auth.isCurator && (
                  <span className="font-mono-tech border border-[#9A7B4F] bg-[#9A7B4F]/15 px-1.5 py-0.5 text-[8.5px] uppercase tracking-[0.16em] text-[#7C6037]">
                    Curator
                  </span>
                )}
              </div>
              <p className="font-mono-tech mt-0.5 truncate text-[10px] text-[#6B6255]">
                {auth.user.email}
              </p>
            </div>
          </div>

          <p className="inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#3B543E]">
            <Cloud className="h-3.5 w-3.5" />
            <span>Saved Plates &amp; Explorer Passport synced to Firestore</span>
          </p>

          <button
            type="button"
            disabled={busy}
            onClick={onSignOut}
            className="vault-btn-outline w-full py-2.5 hover:border-[#A84A2F] hover:bg-[#A84A2F] hover:text-[#F5F0E6]"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      ) : !auth.enabled ? (
        <div className="mt-6 space-y-4">
          <div className="vault-rule border bg-[#ECE4D4]/60 p-4 text-[13.5px] leading-relaxed text-[#6B6255]">
            Firebase environment keys (<code className="font-mono-tech text-[11px] text-[#231F1A]">VITE_FIREBASE_*</code>) are not configured in this build. Your saved plates, Explorer Passport stamps, and Memory Ledger entries are safely stored in browser <code className="font-mono-tech text-[11px] text-[#231F1A]">localStorage</code>.
          </div>
          <button type="button" onClick={onClose} className="vault-btn w-full py-2.5">
            Continue as Guest
          </button>
        </div>
      ) : (
        <div className="mt-5">
          {mode !== 'reset' && (
            <div className="vault-rule mb-5 flex items-center gap-6 border-b" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signin'}
                onClick={() => switchMode('signin')}
                className={`vault-tab ${mode === 'signin' ? 'is-active' : ''}`}
              >
                Sign In
                {mode === 'signin' && (
                  <motion.span
                    layoutId="auth-tab-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#A84A2F]"
                  />
                )}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signup'}
                onClick={() => switchMode('signup')}
                className={`vault-tab ${mode === 'signup' ? 'is-active' : ''}`}
              >
                Sign Up
                {mode === 'signup' && (
                  <motion.span
                    layoutId="auth-tab-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#A84A2F]"
                  />
                )}
              </button>
            </div>
          )}

          {mode !== 'reset' && (
            <>
              <button
                type="button"
                disabled={busy}
                onClick={onGoogle}
                className="flex w-full items-center justify-center gap-2.5 border border-[#C9BBA4] bg-[#ECE4D4]/45 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#231F1A] transition-colors hover:border-[#231F1A] hover:bg-[#ECE4D4]"
              >
                <GoogleMark />
                <span>Continue with Google</span>
              </button>

              <div className="my-5 flex items-center gap-3" aria-hidden="true">
                <span className="h-px flex-1 bg-[#D8CEBD]" />
                <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.18em] text-[#6B6255]">
                  Or
                </span>
                <span className="h-px flex-1 bg-[#D8CEBD]" />
              </div>
            </>
          )}

          <form onSubmit={onSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label
                  htmlFor="auth-name"
                  className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#6B6255]"
                >
                  Full Name
                </label>
                <input
                  id="auth-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Gaviru Fernando"
                  className="vault-input"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="font-mono-tech mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#6B6255]"
              >
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="reader@example.com"
                className="vault-input"
              />
            </div>

            {mode !== 'reset' && (
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="auth-password"
                    className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#6B6255]"
                  >
                    Password
                  </label>
                  {mode === 'signin' && (
                    <button
                      type="button"
                      onClick={() => switchMode('reset')}
                      className="font-mono-tech text-[9.5px] uppercase tracking-[0.12em] text-[#7C6037] transition-colors hover:text-[#A84A2F]"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <input
                  id="auth-password"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="vault-input"
                />
              </div>
            )}

            {error && (
              <p className="border border-[#A84A2F]/50 bg-[#A84A2F]/[0.08] px-3 py-2 text-[12.5px] text-[#7C2F1A]">
                {error}
              </p>
            )}

            {notice && (
              <p className="flex items-start gap-2 border border-[#3B543E]/40 bg-[#4E6B52]/10 px-3 py-2 text-[12.5px] text-[#233325]">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3B543E]" />
                <span>{notice}</span>
              </p>
            )}

            <button type="submit" disabled={busy} className="vault-btn w-full py-3 disabled:opacity-60">
              {busy
                ? 'Please Wait...'
                : mode === 'signup'
                  ? 'Create Account'
                  : mode === 'reset'
                    ? 'Send Reset Link'
                    : 'Sign In'}
            </button>

            {mode === 'reset' && (
              <button
                type="button"
                onClick={() => switchMode('signin')}
                className="font-mono-tech block w-full pt-1 text-center text-[10px] uppercase tracking-[0.16em] text-[#6B6255] transition-colors hover:text-[#231F1A]"
              >
                Back to Sign In
              </button>
            )}
          </form>
        </div>
      )}
    </motion.div>
  )
}

function AuthModal({ open, onClose, auth }) {
  useOverlay(open, onClose)

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[102] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Account sign in"
        >
          <motion.button
            type="button"
            aria-label="Close account modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1D1A16]/72 backdrop-blur-[2px]"
          />
          <AuthDialog auth={auth} onClose={onClose} />
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

export default AuthModal
