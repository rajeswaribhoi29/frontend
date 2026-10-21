import { useState } from "react"
import { NavLink, Link, useNavigate } from "react-router-dom"
import { useCart } from "./cart"
import { getToken, clearToken } from "./api"

const links = [
  ["/", "Home"],
  ["/products", "Products"],
  ["/about", "About"],
]

function Header({ setsearchquery }) {
  const navigate = useNavigate()
  const { count } = useCart()
  const loggedin = !!getToken()
  const [dark, setdark] = useState(() => document.documentElement.classList.contains("dark"))

  //toggle dark/light mode and remember the choice
  function togglemode() {
    const next = !dark
    document.documentElement.classList.toggle("dark", next)
    try { localStorage.setItem("theme", next ? "dark" : "light") } catch { /* storage unavailable */ }
    setdark(next)
  }

  function logout() {
    clearToken()
    navigate("/signin")
  }

  const btn = "rounded-md bg-accent px-3 py-1.5 text-sm font-medium text-accent-ink transition hover:opacity-85 active:scale-[0.98]"

  const linkClass = ({ isActive }) =>
    `text-base transition-colors ${isActive ? "text-accent" : "text-muted hover:text-ink"}`

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-canvas/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 px-6 py-4">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="" className="h-10 w-10 rounded-md object-cover" />
          <span className="font-serif text-2xl tracking-tight text-accent">Fashion Store</span>
        </Link>

        <input
          type="search"
          placeholder="Search products"
          onChange={(e) => setsearchquery(e.target.value)}
          className="field order-last w-full sm:order-none sm:ml-auto sm:w-64"
        />

        <nav className="flex items-center gap-6">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end className={linkClass}>
              {label}
            </NavLink>
          ))}
          <NavLink to="/cart" className={linkClass}>Cart{count > 0 && ` (${count})`}</NavLink>
          {loggedin ? (
            <>
              <NavLink to="/orders" className={linkClass}>Orders</NavLink>
              <NavLink to="/profile" className={linkClass}>Profile</NavLink>
              <button onClick={logout} className={`${btn} cursor-pointer`}>Sign out</button>
            </>
          ) : (
            <>
              <NavLink to="/signin" className={linkClass}>Sign in</NavLink>
              <Link to="/signup" className={btn}>Sign up</Link>
            </>
          )}
          <button
            onClick={togglemode}
            aria-label="Toggle dark mode"
            className="cursor-pointer rounded-md border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:text-ink"
          >
            {dark ? "Light" : "Dark"}
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header
