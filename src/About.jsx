const sections = [
  ["Who we are", "ShopSphere is an eCommerce platform that brings together electronics, fashion, home essentials, beauty items and more. We select our products carefully for quality and customer satisfaction."],
  ["Our mission", "To make online shopping simple: good products, fair prices, and support that answers when you need it."],
  ["Our vision", "To become a marketplace people trust, through transparency and reliability."],
  ["Our journey", "What started as a small online store now serves thousands of customers. We keep expanding the catalog and improving the service as shoppers' needs change."],
  ["Get in touch", "Have questions or feedback? Contact our support team any time."],
]

const reasons = [
  "Wide selection of premium products",
  "Secure and hassle-free payments",
  "Fast and reliable delivery",
  "Easy returns and refunds",
  "Dedicated customer support",
]

function About() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-20">
      <h1 className="rise font-serif text-6xl leading-[1.1] tracking-tight">About us</h1>
      <p className="rise mt-6 text-xl text-muted" style={{ "--i": 1 }}>
        Welcome to ShopSphere, your destination for quality products at affordable prices.
        We are committed to making online shopping simple, secure, and enjoyable.
      </p>

      <div className="mt-16 divide-y divide-line border-y border-line">
        {sections.map(([title, text], i) => (
          <section key={title} className="rise grid gap-2 py-8 sm:grid-cols-[10rem_1fr] sm:gap-8" style={{ "--i": i + 2 }}>
            <h2 className="font-medium">{title}</h2>
            <p className="text-muted">{text}</p>
          </section>
        ))}
      </div>

      <section className="mt-16">
        <h2 className="font-serif text-2xl tracking-tight">Why choose us</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {reasons.map((r) => (
            <li key={r} className="rounded-lg border border-line bg-surface px-5 py-4 text-sm">
              {r}
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default About
