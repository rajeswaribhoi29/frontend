import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { api, setToken } from "./api"

function AuthForm({ mode }) {
  const signup = mode === "signup"
  const navigate = useNavigate()
  const [form, setform] = useState({ name: "", email: "", password: "", confirm: "" })
  const [error, seterror] = useState("")
  const [loading, setloading] = useState(false)

  const change = (e) => setform({ ...form, [e.target.name]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    seterror("")
    if (signup && form.password !== form.confirm) return seterror("Passwords do not match")
    setloading(true)
    try {
      const data = await api(signup ? "/auth/register" : "/auth/login", form)
      if (!data.token) return seterror(data.msg || "Something went wrong")
      setToken(data.token)
      navigate("/products")
    } catch {
      seterror("Could not reach the server")
    } finally {
      setloading(false)
    }
  }

  return (
    <main className="flex min-h-[calc(100vh-73px)] items-center justify-center px-6 py-16">
      <section className="auth-card rise">
        <h1 className="font-serif text-3xl tracking-tight">{signup ? "Create account" : "Welcome back"}</h1>
        <p className="mt-1 mb-8 text-sm text-muted">
          {signup ? "Sign up to get started" : "Sign in to your account"}
        </p>

        <form onSubmit={submit} className="flex flex-col gap-5">
          {signup && (
            <div>
              <label htmlFor="name" className="field-label">Name</label>
              <input id="name" name="name" value={form.name} onChange={change} required className="field" />
            </div>
          )}

          <div>
            <label htmlFor="email" className="field-label">Email</label>
            <input id="email" name="email" type="email" value={form.email} onChange={change} required className="field" />
          </div>

          <div>
            <label htmlFor="password" className="field-label">Password</label>
            <input id="password" name="password" type="password" minLength={6} value={form.password} onChange={change} required className="field" />
          </div>

          {signup && (
            <div>
              <label htmlFor="confirm" className="field-label">Confirm password</label>
              <input id="confirm" name="confirm" type="password" minLength={6} value={form.confirm} onChange={change} required className="field" />
            </div>
          )}

          {error && <p className="text-sm text-red-500">{error}</p>}

          <button type="submit" disabled={loading} className="btn mt-1 disabled:opacity-60">
            {loading ? "Please wait..." : signup ? "Sign up" : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          {signup ? "Already have an account?" : "Don't have an account?"}{" "}
          <Link to={signup ? "/signin" : "/signup"} className="link">{signup ? "Sign in" : "Create one"}</Link>
        </p>
      </section>
    </main>
  )
}

export default AuthForm
