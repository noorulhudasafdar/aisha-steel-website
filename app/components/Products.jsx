
const products = [
  {
    number: "01",
    name: "Cold Rolled Coils",
    shortName: "CRC",
    description:
      "Precision-processed cold rolled steel with excellent surface finish and dimensional accuracy.",
    features: ["Smooth Surface Finish", "Dimensional Accuracy", "Industrial Applications"],
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "02",
    name: "Galvanized Steel",
    shortName: "GI",
    description:
      "Zinc-coated steel designed to provide corrosion resistance and dependable performance.",
    features: ["Corrosion Resistance", "Protective Zinc Coating", "Durable Performance"],
    image:
      "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1200&q=85",
  },
];

export default function Products() {
  return (
    <section
      id="products"
      className="bg-[#101315] px-6 py-28 md:px-16 lg:px-24"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* HEADING */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-[#e87532]" />
              <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#e87532]">
                Our Products
              </span>
            </div>

            <h2 className="text-4xl font-black leading-tight md:text-6xl">
              ENGINEERED
              <br />
              <span className="text-[#e87532]">FOR EXCELLENCE.</span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-8 text-gray-400">
            Explore our range of flat steel products developed
            for diverse industrial and commercial requirements.
          </p>
        </div>

        {/* PRODUCT CARDS */}
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {products.map((product) => (
            <div
              key={product.number}
              className="group overflow-hidden border border-white/10 bg-[#191e21] transition duration-500 hover:-translate-y-2 hover:border-[#e87532]/60"
            >
              <div className="relative h-[280px] overflow-hidden md:h-[350px]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#101315] via-transparent to-transparent" />

                <span className="absolute left-7 top-7 text-sm font-bold tracking-widest text-white/70">
                  / {product.number}
                </span>

                <span className="absolute bottom-6 left-7 text-5xl font-black text-white">
                  {product.shortName}
                </span>
              </div>

              <div className="p-8 md:p-10">
                <h3 className="text-2xl font-bold text-white">
                  {product.name}
                </h3>

                <p className="mt-4 leading-7 text-gray-400">
                  {product.description}
                </p>

                <div className="mt-7 space-y-3">
                  {product.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 text-sm text-gray-300"
                    >
                      <span className="h-1.5 w-1.5 bg-[#e87532]" />
                      {feature}
                    </div>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="mt-9 inline-flex items-center gap-4 border-b border-white/20 pb-3 text-xs font-bold uppercase tracking-widest transition hover:border-[#e87532] hover:text-[#e87532]"
                >
                  Enquire About Product <span>↗</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
