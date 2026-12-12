"use client";
const applications = [
  {
    number: "01",
    title: "Automotive",
    description:
      "Flat steel materials used in automotive components and vehicle manufacturing.",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "02",
    title: "Construction",
    description:
      "Steel applications across construction, infrastructure and building projects.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "03",
    title: "Home Appliances",
    description:
      "Steel materials used in the manufacturing of household appliances.",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "04",
    title: "Industrial Equipment",
    description:
      "Flat steel products used in various industrial equipment and applications.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1000&q=85",
  },
];

export default function Applications() {
  return (
    <section
      id="applications"
      className="bg-[#101315] px-6 py-28 md:px-16 lg:px-24"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* HEADER */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-[#e87532]" />
              <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#e87532]">
                Where Steel Matters
              </span>
            </div>

            <h2 className="text-4xl font-black leading-tight md:text-6xl">
              POWERING
              <br />
              <span className="text-[#e87532]">EVERY INDUSTRY.</span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-8 text-gray-400">
            Steel is an essential material across modern industries.
            Explore some of the sectors where flat steel products
            find applications.
          </p>
        </div>

        {/* APPLICATION GRID */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {applications.map((item) => (
            <div
              key={item.number}
              className="group relative h-[420px] overflow-hidden bg-[#191e21]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#101315] via-[#101315]/35 to-transparent" />

              <div className="absolute left-6 top-6">
                <span className="text-sm font-bold tracking-widest text-[#e87532]">
                  / {item.number}
                </span>
              </div>

              <div className="absolute bottom-0 p-7">
                <div className="mb-4 h-[2px] w-10 bg-[#e87532] transition-all duration-500 group-hover:w-20" />

                <h3 className="text-2xl font-black text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-300">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM LINE */}
        <div className="mt-14 flex flex-col justify-between gap-5 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <p className="text-sm text-gray-400">
            STRONG MATERIALS. STRONGER POSSIBILITIES.
          </p>

          <a
            href="#products"
            className="text-xs font-bold uppercase tracking-widest text-[#e87532] transition hover:text-white"
          >
            Explore Our Products ↗
          </a>
        </div>

      </div>
    </section>
  );
}
