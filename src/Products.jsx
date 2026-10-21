import { useState, useEffect } from "react"
import Card from "./Card"
import { API } from "./api"

function Products({ searchquery }) {
  const [products, setproducts] = useState([])
  const [loading, setloading] = useState(true)

  useEffect(() => {
    fetch(`${API}/products`)
      .then((response) => response.json())
      .then((data) => setproducts(Array.isArray(data) ? data : []))
      .catch(() => setproducts([]))
      .finally(() => setloading(false))
  }, [])

  const filteredproducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchquery.toLowerCase())
  )

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-12">
        <h1 className="font-serif text-5xl tracking-tight">Products</h1>
        <p className="mt-2 text-muted">
          {loading ? "Loading..." : `${filteredproducts.length} items`}
        </p>
      </div>

      {!loading && filteredproducts.length === 0 ? (
        <p className="py-24 text-center text-muted">No products match your search.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {filteredproducts.map((e, i) => (
            <Card key={e._id} index={Math.min(i, 12)} product={e} />
          ))}
        </div>
      )}
    </main>
  )
}

export default Products
