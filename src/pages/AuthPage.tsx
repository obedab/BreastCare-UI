import {
  Building2,
  BriefcaseMedical,
  Eye,
  EyeOff,
  Heart,
  LoaderCircle,
  LockKeyhole,
  LogIn,
  Mail,
  ShieldCheck,
  UserPlus,
  UserRound,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { useState, type ChangeEvent, type ReactNode, type SubmitEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router'
import scan from '../assets/auth-scan.webp'
import { useAuth } from '../auth/AuthContext'
import { RibbonLogo } from '../components/common/RibbonLogo'
import { ModelStatusBadge } from '../components/layout/ModelStatusBadge'
import { ThemeToggle } from '../components/layout/ThemeToggle'
import { INSTITUTIONS, OTHER, ROLES } from '../config/institutions'
import { ApiError, login, signup } from '../services/api'

type Mode = 'signin' | 'signup'
type Field =
  | 'fullName'
  | 'email'
  | 'institution'
  | 'otherInstitution'
  | 'role'
  | 'password'
  | 'confirm'
  | 'agree'
type TextField = Exclude<Field, 'agree'>

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/
const EMPTY: Record<TextField, string> = {
  fullName: '',
  email: '',
  institution: '',
  otherInstitution: '',
  role: '',
  password: '',
  confirm: '',
}
const FEATURES = [
  { icon: ShieldCheck, label: 'Reliable Insights', color: 'text-emerald-300' },
  { icon: Zap, label: 'Fast Analysis', color: 'text-amber-300' },
  { icon: Heart, label: 'Better Care', color: 'text-sky-300' },
]

/** One page: sign in, or create an account first. */
export function AuthPage() {
  const { user, signIn } = useAuth()
  const navigate = useNavigate()
  const from = (useLocation().state as { from?: string } | null)?.from ?? '/'

  const [mode, setMode] = useState<Mode>('signin')
  const [values, setValues] = useState(EMPTY)
  const [agree, setAgree] = useState(false)
  const [remember, setRemember] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showErrors, setShowErrors] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (user) return <Navigate to={from} replace />

  const isSignup = mode === 'signup'
  const institution =
    values.institution === OTHER ? values.otherInstitution.trim() : values.institution

  // In the order of the form, so the first wrong field gets the focus
  const errors: Partial<Record<Field, string>> = {}
  if (isSignup && values.fullName.trim().length < 2) errors.fullName = 'Enter your full name.'
  if (!EMAIL.test(values.email.trim())) errors.email = 'Enter a valid email address.'
  if (isSignup) {
    if (!values.institution) errors.institution = 'Select your institution.'
    else if (institution.length < 2) errors.otherInstitution = 'Enter the name of your institution.'
    if (!values.role) errors.role = 'Select your role.'
    if (values.password.length < 8) errors.password = 'Use at least 8 characters.'
    if (values.confirm !== values.password) errors.confirm = 'The passwords do not match.'
    if (!agree) errors.agree = 'Please confirm to continue.'
  } else if (!values.password) {
    errors.password = 'Enter your password.'
  }
  const errorOf = (field: Field) => (showErrors ? errors[field] : undefined)

  function changeMode(next: Mode) {
    setMode(next)
    setShowErrors(false)
    setError(null)
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const firstWrong = (Object.keys(errors) as Field[])[0]
    if (firstWrong) {
      setShowErrors(true)
      document.getElementById(firstWrong)?.focus()
      return
    }
    setLoading(true)
    setError(null)
    try {
      const email = values.email.trim()
      const result = isSignup
        ? await signup({
            full_name: values.fullName.trim(),
            email,
            institution,
            role: values.role,
            password: values.password,
          })
        : await login(email, values.password)
      signIn(result, remember)
      navigate(from, { replace: true })
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  /** The props every text box and list shares */
  function fieldProps(field: TextField) {
    const message = errorOf(field)
    return {
      id: field,
      value: values[field],
      onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        setValues({ ...values, [field]: e.target.value }),
      'aria-invalid': message !== undefined,
      'aria-describedby': message ? `${field}-error` : undefined,
      // An empty list shows its prompt in grey, like the placeholder of a text box
      className: `h-11 w-full rounded-xl border bg-surface px-4 placeholder:text-muted/70 focus:ring-2 focus:ring-tab/40 focus:outline-none ${
        message ? 'border-malignant' : 'border-line'
      } ${values[field] ? '' : 'text-muted/90'} ${field === 'password' || field === 'confirm' ? 'pr-12' : ''}`,
    }
  }

  const eye = (
    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      aria-label={showPassword ? 'Hide password' : 'Show password'}
      className="absolute inset-y-0 right-0 grid w-12 place-items-center text-muted hover:text-ink"
    >
      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
    </button>
  )

  return (
    <div className="grid min-h-dvh bg-canvas lg:grid-cols-[2fr_3fr]">
      {/* Brand panel, on large screens only */}
      <aside className="relative hidden flex-col overflow-hidden bg-navy p-10 text-white lg:sticky lg:top-0 lg:flex lg:h-dvh xl:p-12">
        <img
          src={scan}
          alt=""
          className="absolute inset-x-0 bottom-0 h-3/5 w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-linear-to-b from-navy from-40% via-navy/50 to-navy/90" />

        <div className="relative flex items-center gap-3">
          <RibbonLogo className="h-14 w-10" />
          <div>
            <p className="text-2xl font-semibold">BreastCare</p>
            <p className="text-sm text-indigo-200">Smart Diagnosis Support</p>
          </div>
        </div>

        <div className="relative mt-16">
          <h1 className="text-4xl leading-tight font-bold xl:text-5xl xl:leading-tight">
            Smarter
            <span className="block">Breast Cancer</span>
            <span className="block text-pink-400">Care with AI</span>
          </h1>
          <p className="mt-5 max-w-sm text-lg text-indigo-100">
            Assist healthcare professionals with accurate and reliable predictions.
          </p>
        </div>

        <ul className="relative mt-auto grid grid-cols-3 gap-4 pt-10 text-center">
          {FEATURES.map(({ icon: Icon, label, color }) => (
            <li key={label} className="flex flex-col items-center gap-2 text-sm text-indigo-50">
              <Icon size={30} className={color} aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </aside>

      <main className="relative flex flex-col overflow-hidden bg-surface px-4 py-5 sm:px-10">
        <div className="relative z-10 flex items-center justify-end gap-2">
          <ModelStatusBadge />
          <ThemeToggle />
        </div>

        <div className="relative z-10 mx-auto my-auto w-full max-w-md py-8">
          {/* On phones the brand panel is hidden, so the name is shown here instead */}
          <div className="mb-6 flex items-center justify-center gap-3 lg:hidden">
            <RibbonLogo className="h-12 w-9" />
            <span className="text-2xl font-semibold">BreastCare</span>
          </div>

          <h2 className="text-center text-3xl font-bold sm:text-4xl">
            {isSignup ? 'Create Account' : 'Welcome Back!'}
          </h2>
          <p className="mt-2 text-center text-lg text-muted">
            {isSignup
              ? 'Join our secure platform for better diagnostic support.'
              : 'Sign in to access your clinical workspace.'}
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
            {isSignup && (
              <FormField
                id="fullName"
                label="Full Name"
                icon={UserRound}
                error={errorOf('fullName')}
              >
                <input
                  {...fieldProps('fullName')}
                  autoComplete="name"
                  maxLength={100}
                  placeholder="Enter your full name"
                />
              </FormField>
            )}

            <FormField
              id="email"
              label={isSignup ? 'Professional Email' : 'Email Address'}
              icon={Mail}
              error={errorOf('email')}
            >
              <input
                {...fieldProps('email')}
                type="email"
                autoComplete="email"
                maxLength={254}
                placeholder="Enter your professional email"
              />
            </FormField>

            {isSignup && (
              <>
                <FormField
                  id="institution"
                  label="Healthcare Institution"
                  icon={Building2}
                  error={errorOf('institution')}
                >
                  <select {...fieldProps('institution')}>
                    <option value="" disabled>
                      Select your institution
                    </option>
                    {INSTITUTIONS.map((name) => (
                      <option key={name}>{name}</option>
                    ))}
                  </select>
                </FormField>
                {values.institution === OTHER && (
                  <FormField
                    id="otherInstitution"
                    label="Institution name"
                    icon={Building2}
                    error={errorOf('otherInstitution')}
                  >
                    <input
                      {...fieldProps('otherInstitution')}
                      maxLength={120}
                      placeholder="Enter the name of your institution"
                    />
                  </FormField>
                )}
                <FormField
                  id="role"
                  label="Professional Role"
                  icon={BriefcaseMedical}
                  error={errorOf('role')}
                >
                  <select {...fieldProps('role')}>
                    <option value="" disabled>
                      Select your role
                    </option>
                    {ROLES.map((role) => (
                      <option key={role}>{role}</option>
                    ))}
                  </select>
                </FormField>
              </>
            )}

            <FormField
              id="password"
              label="Password"
              icon={LockKeyhole}
              error={errorOf('password')}
            >
              <input
                {...fieldProps('password')}
                type={showPassword ? 'text' : 'password'}
                autoComplete={isSignup ? 'new-password' : 'current-password'}
                maxLength={128}
                placeholder={isSignup ? 'Create a password (8+ characters)' : 'Enter your password'}
              />
              {eye}
            </FormField>

            {isSignup && (
              <FormField
                id="confirm"
                label="Confirm Password"
                icon={LockKeyhole}
                error={errorOf('confirm')}
              >
                <input
                  {...fieldProps('confirm')}
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  maxLength={128}
                  placeholder="Confirm your password"
                />
                {eye}
              </FormField>
            )}

            {isSignup ? (
              <div>
                <label className="flex items-start gap-2.5 text-sm">
                  <input
                    id="agree"
                    type="checkbox"
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                    aria-describedby={errorOf('agree') ? 'agree-error' : undefined}
                    className="mt-0.5 size-4 accent-tab"
                  />
                  I confirm that I am a healthcare professional and that I will never enter patient
                  names.
                </label>
                {errorOf('agree') && (
                  <p id="agree-error" className="mt-1 text-xs text-malignant">
                    {errorOf('agree')}
                  </p>
                )}
              </div>
            ) : (
              <label className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="size-4 accent-tab"
                />
                Remember me
                <span className="text-sm text-muted">(not on shared computers)</span>
              </label>
            )}

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-rose-50 p-3 text-sm text-malignant dark:bg-rose-950/40"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-teal-700 text-lg font-medium text-white shadow-sm transition hover:bg-teal-800 disabled:opacity-70"
            >
              {loading ? (
                <LoaderCircle size={20} className="animate-spin" aria-hidden="true" />
              ) : isSignup ? (
                <UserPlus size={20} aria-hidden="true" />
              ) : (
                <LogIn size={20} aria-hidden="true" />
              )}
              {isSignup ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          {isSignup && (
            <p className="mt-4 flex items-center justify-center gap-2 text-center text-sm text-muted">
              <ShieldCheck size={20} className="shrink-0 text-teal-700" aria-hidden="true" />
              Only authorized healthcare professionals are allowed to use this platform.
            </p>
          )}

          <p className="mt-6 text-center">
            {isSignup ? 'Already have an account?' : 'Don’t have an account?'}{' '}
            <button
              type="button"
              onClick={() => changeMode(isSignup ? 'signin' : 'signup')}
              className="font-semibold text-tab hover:underline"
            >
              {isSignup ? 'Sign In' : 'Sign Up'}
            </button>
          </p>
        </div>

        {/* Soft wave at the bottom, as in the design */}
        <svg
          viewBox="0 0 600 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full text-indigo-50 dark:text-indigo-950/40"
        >
          <path d="M0 55C120 20 240 90 380 50S560 30 600 45V100H0Z" fill="currentColor" />
        </svg>
      </main>
    </div>
  )
}

interface FormFieldProps {
  id: Field
  label: string
  icon: LucideIcon
  error?: string
  children: ReactNode
}

function FormField({ id, label, icon: Icon, error, children }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="flex items-center gap-2.5 text-[15px] font-semibold">
        <Icon size={18} className="text-nav-active dark:text-indigo-300" aria-hidden="true" />
        {label}
      </label>
      <div className="relative mt-1.5">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-malignant">
          {error}
        </p>
      )}
    </div>
  )
}
