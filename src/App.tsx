


import { useState, type FormEvent } from 'react'
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  ChartNoAxesCombined,
  Bot,
  CheckCircle2,
  Rocket,
  Activity,
  Cloud,
  Users,
  UserRound,
  UserPlus,
} from 'lucide-react'

function App() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [isSignUp, setIsSignUp] = useState(false)
  const [fullName, setFullName] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [formMessage, setFormMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const features = [
    {
      icon: Bot,
      title: 'AI Automation',
      description: 'Automate testing workflows intelligently.',
    },
    {
      icon: ChartNoAxesCombined,
      title: 'Smart Analytics',
      description: 'Turn testing data into useful insights.',
    },
    {
      icon: ShieldCheck,
      title: 'Quality Assurance',
      description: 'Improve reliability and software quality.',
    },
    {
      icon: Sparkles,
      title: 'AI Insights',
      description: 'Make smarter decisions with AI.',
    },
  ]

  const metrics = [
    {
      title: 'Quality Confidence',
      value: '94.8%',
      icon: ShieldCheck,
      color: 'text-blue-600',
      change: '+5.2%',
    },
    {
      title: 'AI Insights',
      value: '24',
      icon: Sparkles,
      color: 'text-purple-600',
      change: '12 new',
    },
    {
      title: 'Release Readiness',
      value: '92%',
      icon: Rocket,
      color: 'text-green-600',
      change: 'Ready',
    },
    {
      title: 'Test Coverage',
      value: '87.5%',
      icon: ChartNoAxesCombined,
      color: 'text-orange-600',
      change: '+3.8%',
    },
  ]

const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault()
  setFormMessage('')
  setIsLoading(true)

  try {
    const endpoint = isSignUp
      ? 'http://localhost:5001/api/auth/signup'
      : 'http://localhost:5001/api/auth/login'

    const requestBody = isSignUp
      ? { fullName, email, password, confirmPassword }
      : { email, password, rememberMe }

    const response = await fetch(endpoint, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong')
    }

    if (isSignUp) {
      setFormMessage('Account created successfully! Please sign in.')
      setIsSignUp(false)
      setPassword('')
      setConfirmPassword('')
      return
    }

    setFormMessage('Login successful! Redirecting...')

window.location.href = 'http://localhost:5174'



  } catch (error) {
    setFormMessage(
      error instanceof Error
        ? error.message
        : 'Unable to connect to the server'
    )
  } finally {
    setIsLoading(false)
  }
}


  return (
    <main className="min-h-screen overflow-x-hidden bg-white">

      {/* HEADER */}
      <header className="mx-auto flex w-full max-w-[1900px] items-center px-6 py-5 sm:px-10 lg:px-14">
        <div className="flex items-center gap-3">
          <img
            src="/company-logo.png"
            alt="Thought Frameworks Logo"
            className="h-12 w-auto object-contain"
          />

          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
            Thought Frameworks
          </h2>
        </div>
      </header>

      {/* THREE COLUMN MAIN LAYOUT */}
      <div
  className="
    mx-auto grid w-full max-w-[1900px]
    grid-cols-1 items-start gap-6
    px-6 pb-10 pt-8
    sm:px-8 lg:px-10
    xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)_360px]
  "
>

        {/* LEFT: HERO AND FEATURES */}
        <section className=" -mt-16  min-w-0 pt-8">

          <p className="text-sm text-slate-800 sm:text-base">
            AI-Native Quality Intelligence Platform
          </p>

          <h1
            className="
              mt-2 whitespace-nowrap
              text-[18px] font-bold leading-tight
              text-slate-950
              2xl:text-[20px]
            "
          >
            Transform Your Career with AI-Powered Quality Engineering
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
            A unified, AI-powered platform for requirements, test cases,
            and test execution. Automation and quality intelligence.
          </p>

          {/* FEATURES */}
          <div className="mt-9 space-y-6">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.title}
                  className="flex items-center gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/70 text-purple-600 shadow-sm">
                    <Icon size={24} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {feature.title}
                    </h3>

                    <p className="mt-1 text-sm leading-5 text-slate-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* CENTER: QUALITY ENGINEERING DASHBOARD */}
        <section className="min-w-0 pt-8">

          <div className="rounded-2xl border border-slate-100 bg-white/80 p-4 shadow-xl backdrop-blur-md sm:p-5">

            {/* DASHBOARD HEADER */}
            <div className="mb-5 flex items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Quality Intelligence
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Overall quality performance
                </p>
              </div>

              <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                <Activity size={23} />
              </div>
            </div>

            {/* METRIC CARDS */}
            <div className="grid grid-cols-2 gap-3">
              {metrics.map((metric) => {
                const Icon = metric.icon

                return (
                  <div
                    key={metric.title}
                    className="min-w-0 rounded-xl border border-slate-200/80 bg-white p-3 sm:p-4"
                  >
                    <div className="mb-3 flex items-center justify-between gap-1">
                      <Icon size={21} className={metric.color} />

                      <span className="text-[10px] font-semibold text-green-600">
                        {metric.change}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-slate-900">
                      {metric.value}
                    </h3>

                    <p className="mt-1 text-xs leading-4 text-slate-500">
                      {metric.title}
                    </p>
                  </div>
                )
              })}
            </div>

            {/* TEST EXECUTION */}
            <div className="mt-4 rounded-xl border border-slate-200/80 bg-white p-4">

              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-800">
                  Test Execution
                </h3>

                <span className="text-xs text-slate-400">
                  Sample data
                </span>
              </div>

              <div className="space-y-4">

                <div>
                  <div className="mb-2 flex justify-between text-xs">
                    <span className="text-slate-600">Passed Tests</span>
                    <span className="font-semibold text-green-600">96%</span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-[96%] rounded-full bg-green-500" />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between text-xs">
                    <span className="text-slate-600">Failed Tests</span>
                    <span className="font-semibold text-red-500">4%</span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-[4%] rounded-full bg-red-500" />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between text-xs">
                    <span className="text-slate-600">Test Coverage</span>
                    <span className="font-semibold text-blue-600">87.5%</span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-[87.5%] rounded-full bg-blue-500" />
                  </div>
                </div>

              </div>
            </div>

            {/* RELEASE READINESS */}
            <div className="mt-4 rounded-xl border border-slate-200/80 bg-white p-4">
              <div className="mb-3 flex items-center gap-2">
                <CheckCircle2 size={19} className="text-green-600" />

                <h3 className="text-sm font-bold text-slate-800">
                  Release Readiness
                </h3>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-2xl font-bold text-slate-900">92%</p>

                  <p className="mt-1 text-xs text-slate-500">
                    Quality release score
                  </p>
                </div>

                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  Ready
                </span>
              </div>
            </div>

            {/* AI INSIGHTS */}
            <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/80 p-4">
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-blue-600" />

                <h3 className="text-sm font-bold text-slate-800">
                  AI Quality Insights
                </h3>
              </div>

              <p className="mt-2 text-xs leading-5 text-slate-600">
                Quality trends are improving. Review test coverage
                and unresolved defects before release.
              </p>
            </div>

          </div>
        </section>

        {/* RIGHT: LOGIN / SIGN UP CARD */}
        <section className="flex min-w-0 items-start justify-center pt-8">
          <div className="w-full max-w-[420px] rounded-2xl border border-slate-100 bg-white p-6 shadow-2xl sm:p-8">
            <div className="mb-7">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                {isSignUp ? <UserPlus size={27} /> : <LockKeyhole size={27} />}
              </div>
              <h2 className="text-3xl font-bold text-slate-900">
                {isSignUp ? 'Create Account' : 'Welcome Back!'}
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                {isSignUp
                  ? 'Create your account to get started with Thought Frameworks.'
                  : 'Please enter your details to sign in.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {isSignUp && (
                <div>
                  <label htmlFor="fullName" className="mb-2 block text-sm font-semibold text-slate-700">Full Name</label>
                  <div className="relative">
                    <UserRound size={19} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input id="fullName" type="text" required autoComplete="name" value={fullName}
                      onChange={(e) => setFullName(e.target.value)} placeholder="Enter your full name"
                      className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">Email Address</label>
                <div className="relative">
                  <Mail size={19} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input id="email" type="email" required autoComplete="email" value={email}
                    onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email"
                    className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
                <div className="relative">
                  <LockKeyhole size={19} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input id="password" type={showPassword ? 'text' : 'password'} required minLength={8}
                    autoComplete={isSignUp ? 'new-password' : 'current-password'} value={password}
                    onChange={(e) => setPassword(e.target.value)} placeholder={isSignUp ? 'Create a password (8+ characters)' : 'Enter your password'}
                    className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-11 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700">
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {isSignUp ? (
                <div>
                  <label htmlFor="confirmPassword" className="mb-2 block text-sm font-semibold text-slate-700">Confirm Password</label>
                  <div className="relative">
                    <LockKeyhole size={19} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input id="confirmPassword" type="password" required minLength={8} autoComplete="new-password"
                      value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Re-enter your password"
                      className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                  <label className="flex cursor-pointer items-center gap-2 text-slate-600">
                    <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="h-4 w-4 accent-blue-600" />
                    Remember me
                  </label>
                  <a href="#forgot-password" onClick={(e) => { e.preventDefault(); setFormMessage('Password reset will be added with the backend.') }} className="font-semibold text-blue-600 hover:underline">Forgot password?</a>
                </div>
              )}

              {formMessage && (
                <p role="status" className="rounded-lg bg-blue-50 px-3 py-2 text-sm text-blue-700">{formMessage}</p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading
                  ? 'Please wait...'
                  : isSignUp
                    ? 'Create Account'
                    : 'Sign In'}
                {!isLoading && <ArrowRight size={19} />}
              </button>
            </form>


            <p className="mt-7 text-center text-sm text-slate-600">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button type="button" onClick={() => { setIsSignUp(!isSignUp); setFormMessage(''); setPassword(''); setConfirmPassword(''); setShowPassword(false) }} className="font-semibold text-blue-600 hover:underline">
                {isSignUp ? 'Sign In' : 'Sign Up'}
              </button>
            </p>

            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-400">
              <CheckCircle2 size={15} />
              Secure sign-in experience
            </div>
          </div>
        </section>
      </div>

      {/* BOTTOM TRUST STRIP */}
      <footer className="border-t border-slate-100 bg-white px-6 py-5 sm:px-10 lg:px-14">
        <div className="mx-auto grid max-w-[1500px] grid-cols-2 gap-5 md:grid-cols-4">

          <div className="flex items-center gap-3">
            <ShieldCheck size={24} className="shrink-0 text-blue-700" />

            <div>
              <p className="text-sm font-semibold text-slate-800">
                Secure & Compliant
              </p>

              <p className="text-xs text-slate-500">
                Enterprise-grade security
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Users size={24} className="shrink-0 text-blue-700" />

            <div>
              <p className="text-sm font-semibold text-slate-800">
                Trusted by Teams
              </p>

              <p className="text-xs text-slate-500">
                Engineering, QA and Product
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Cloud size={24} className="shrink-0 text-blue-700" />

            <div>
              <p className="text-sm font-semibold text-slate-800">
                Flexible Deployment
              </p>

              <p className="text-xs text-slate-500">
                Cloud, Private or On-Premises
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ChartNoAxesCombined size={24} className="shrink-0 text-blue-700" />

            <div>
              <p className="text-sm font-semibold text-slate-800">
                Scalable Platform
              </p>

              <p className="text-xs text-slate-500">
                Built for Enterprise Teams
              </p>
            </div>
          </div>

        </div>
      </footer>

    </main>
  )
}

export default App
