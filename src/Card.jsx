import { useCart } from "./cart"

function Card(props) {
  const { add } = useCart()

  return (
    <article
      className="rise group flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-shadow duration-200 hover:shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
      style={{ "--i": props.index }}
    >
      <div className="flex h-80 items-center justify-center bg-tint p-8">
        <img
          className="max-h-full mix-blend-multiply dark:mix-blend-normal w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          src={props.product.image}
          alt={props.product.title}
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between gap-3 border-t border-line p-5">
        <h2 className="line-clamp-2 text-base font-medium">{props.product.title}</h2>
        <div className="flex items-center justify-between">
          <p className="text-base font-medium text-accent">${props.product.price}</p>
          <button onClick={() => add(props.product)} className="cursor-pointer rounded-md border border-line px-3 py-1.5 text-sm transition hover:border-accent hover:text-accent active:scale-[0.98]">
            Add to cart
          </button>
        </div>
      </div>
    </article>
  )
}

export default Card
