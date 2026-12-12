
const sustainabilityAreas = [
  {
    number: "01",
    title: "Energy Efficiency",
    description:
      "Promoting efficient energy use and responsible manufacturing practices to support sustainable industrial operations.",
    icon: "⚡",
  },
  {
    number: "02",
    title: "Resource Management",
    description:
      "Encouraging the efficient use of raw materials and resources throughout industrial processes.",
    icon: "♻",
  },
  {
    number: "03",
    title: "Waste Management",
    description:
      "Focusing on responsible waste handling, recycling opportunities and improved operational practices.",
    icon: "↻",
  },
  {
    number: "04",
    title: "Environmental Responsibility",
    description:
      "Building awareness of environmental responsibility through continuous improvement in industrial operations.",
    icon: "🌱",
  },
];

export default function Sustainability() {
  return (
    <section
      id="sustainability"
      className="relative overflow-hidden bg-[#101315] px-6 py-28 md:px-12"
    >
      <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#e87532]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1400px]">
        <div className="mb-16 grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.35em] text-[#e87532]">
              Responsibility & Progress
            </p>

            <h2 className="text-4xl font-black uppercase leading-tight text-white md:text-6xl">
              Steel Today.
              <br />
              <span className="text-[#e87532]">Sustainable Tomorrow.</span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-gray-400">
            Sustainable industrial development begins with responsible
            decisions. Explore the key areas that support more efficient
            resource use and environmental responsibility.
          </p>
        </div>

        <div className="mb-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {sustainabilityAreas.map((item) => (
            <div
              key={item.number}
              className="group border border-white/10 bg-[#191e21] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#e87532]/60"
            >
              <div className="mb-12 flex items-center justify-between">
                <span className="text-3xl">{item.icon}</span>
                <span className="text-sm tracking-widest text-gray-600">
                  {item.number}
                </span>
              </div>

              <h3 className="mb-4 text-xl font-bold text-white transition group-hover:text-[#e87532]">
                {item.title}
              </h3>

              <p className="text-sm leading-7 text-gray-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="relative overflow-hidden border border-white/10 bg-[#191e21] p-8 md:p-14">
          <div className="absolute right-0 top-0 h-full w-2 bg-[#e87532]" />

          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#e87532]">
            Our Perspective
          </p>

          <h3 className="max-w-3xl text-3xl font-bold leading-tight text-white md:text-4xl">
            Progress is not just about what we produce, but how responsibly
            we produce it.
          </h3>
        </div>
      </div>
    </section>
  );
}
