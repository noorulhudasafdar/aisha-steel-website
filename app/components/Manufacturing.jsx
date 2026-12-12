
const stages = [
  {
    number: "01",
    title: "Raw Material",
    description:
      "Steel input materials are prepared for further processing.",
    icon: "◈",
  },
  {
    number: "02",
    title: "Cold Rolling",
    description:
      "Steel is processed to achieve the required thickness and surface finish.",
    icon: "▤",
  },
  {
    number: "03",
    title: "Galvanizing",
    description:
      "A zinc coating is applied to steel to improve corrosion resistance.",
    icon: "⬡",
  },
  {
    number: "04",
    title: "Quality Inspection",
    description:
      "Product characteristics are checked against applicable quality requirements.",
    icon: "✓",
  },
];

export default function Manufacturing() {
  return (
    <section
      id="manufacturing"
      className="relative overflow-hidden bg-[#191e21] px-6 py-28 md:px-16 lg:px-24"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* SECTION HEADER */}
        <div className="mb-16">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[2px] w-12 bg-[#e87532]" />
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#e87532]">
              How We Work
            </span>
          </div>

          <h2 className="text-4xl font-black leading-tight md:text-6xl">
            THE ART OF
            <br />
            <span className="text-[#e87532]">STEEL MAKING.</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-400">
            Explore an illustrative overview of the processes involved
            in producing flat steel products, from material preparation
            to quality inspection.
          </p>
        </div>

        {/* FACTORY IMAGE */}
        <div className="relative mb-20 h-[280px] overflow-hidden md:h-[450px]">
          <img
            src="https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1800&q=90"
            alt="Industrial steel manufacturing facility"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#101315]/90 via-[#101315]/40 to-transparent" />

          <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#e87532]">
              Precision • Technology • Quality
            </p>
            <h3 className="mt-4 max-w-lg text-3xl font-black md:text-5xl">
              ENGINEERING
              <br />
              EVERY DETAIL.
            </h3>
          </div>
        </div>

        {/* PROCESS TIMELINE */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((stage) => (
            <div
              key={stage.number}
              className="group border-t border-white/20 pt-7 transition duration-300 hover:border-[#e87532]"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold tracking-widest text-[#e87532]">
                  / {stage.number}
                </span>

                <span className="text-3xl text-[#e87532] transition duration-300 group-hover:scale-110">
                  {stage.icon}
                </span>
              </div>

              <h3 className="mt-8 text-xl font-bold text-white">
                {stage.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                {stage.description}
              </p>

              <div className="mt-8 h-[2px] w-0 bg-[#e87532] transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
