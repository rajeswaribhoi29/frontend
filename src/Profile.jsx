import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { api, clearToken } from "./api"

function Profile() {
  const navigate = useNavigate()
  const [user, setuser] = useState(null)
  const [orders, setorders] = useState([])
  const [error, seterror] = useState("")

  useEffect(() => {
    api("/auth/me")
      .then((data) => (data._id ? setuser(data) : seterror(data.msg)))
      .catch(() => seterror("Could not reach the server"))
    api("/orders")
      .then((data) => Array.isArray(data) && setorders(data))
      .catch(() => {})
  }, [])

  function logout() {
    clearToken()
    navigate("/signin")
  }

  const spent = orders.reduce((sum, o) => sum + o.total, 0)

  const rows = user && [
    ["Name", user.name],
    ["Email", user.email],
    ["Account type", user.role],
    ["Member since", new Date(user.createdAt).toLocaleDateString()],
    ["Orders placed", orders.length],
    ["Total spent", `$${spent.toFixed(2)}`],
  ]

  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      {error && <p className="text-muted">{error}</p>}

      {user && (
        <>
          <div className="flex items-center gap-5">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-tint font-serif text-3xl text-accent">
              {user.name[0].toUpperCase()}
            </span>
            <div>
              <h1 className="font-serif text-4xl tracking-tight">{user.name}</h1>
              <p className="text-muted">{user.email}</p>
            </div>
          </div>
          <dl className="mt-10 divide-y divide-line border-y border-line">
            {rows.map(([label, value]) => (
              <div key={label} className="flex justify-between py-4">
                <dt className="text-muted">{label}</dt>
                <dd className="capitalize">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex items-center gap-6">
            <Link to="/orders" className="link">My orders</Link>
            <button onClick={logout} className="cursor-pointer text-muted hover:text-accent">Sign out</button>
          </div>
        </>
      )}
    </main>
  )
}

export default Profile
