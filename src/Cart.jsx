import { Link } from "react-router-dom"
import { useCart } from "./cart"

function Cart() {
  const { items, setQty, remove, total } = useCart()

  if (items.length === 0)
    return (
      <main className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h1 className="font-serif text-4xl tracking-tight">Your cart is empty</h1>
        <Link to="/products" className="link mt-6 inline-block">Browse products</Link>
      </main>
    )

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="font-serif text-5xl tracking-tight">Cart</h1>

      <ul className="mt-10 divide-y divide-line border-y border-line">
        {items.map((item) => (
          <li key={item._id} className="flex items-center gap-5 py-5">
            <img src={item.image} alt="" className="h-20 w-20 rounded-md bg-tint object-contain p-2" />
            <div className="flex-1">
              <h2 className="line-clamp-1 font-medium">{item.title}</h2>
              <p className="text-sm text-muted">${item.price}</p>
              <button onClick={() => remove(item._id)} className="mt-1 cursor-pointer text-sm text-muted hover:text-accent">
                Remove
              </button>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setQty(item._id, item.qty - 1)} className="qty">-</button>
              <span className="w-6 text-center">{item.qty}</span>
              <button onClick={() => setQty(item._id, item.qty + 1)} className="qty">+</button>
            </div>
            <p className="w-24 text-right font-medium">${(item.price * item.qty).toFixed(2)}</p>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex items-center justify-between">
        <p className="text-xl">Total <span className="ml-2 font-medium text-accent">${total.toFixed(2)}</span></p>
        <Link to="/checkout" className="btn w-auto px-8 text-center">Checkout</Link>
      </div>
    </main>
  )
}

export default Cart
