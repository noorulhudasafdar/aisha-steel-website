
const newsItems = [
  {
    number: "01",
    category: "Company Updates",
    title: "Company News & Announcements",
    description:
      "Stay informed about company developments, announcements and important updates.",
  },
  {
    number: "02",
    category: "Industry Insights",
    title: "Steel Industry Developments",
    description:
      "Explore developments and trends shaping the steel and manufacturing industry.",
  },
  {
    number: "03",
    category: "Corporate Information",
    title: "Corporate Highlights",
    description:
      "Discover corporate activities, milestones and information about the company.",
  },
];

export default function News() {
  return (
    <section id="news" className="bg-[#191e21] px-6 py-28 md:px-12">
      <div className="mx-auto max-w-[1400px]">
        <p className="mb-5 text-sm font-bold uppercase tracking-[0.35em] text-[#e87532]">
          Latest Updates
        </p>

        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="text-4xl font-black uppercase text-white md:text-6xl">
            News & <span className="text-[#e87532]">Insights.</span>
          </h2>

          <p className="max-w-md leading-7 text-gray-400">
            Explore company updates, industry developments and corporate
            information.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {newsItems.map((item) => (
            <article
              key={item.number}
              className="group border border-white/10 bg-[#101315] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#e87532]"
            >
              <div className="mb-12 flex justify-between">
                <span className="text-sm font-bold text-[#e87532]">
                  {item.category}
                </span>
                <span className="text-sm text-gray-600">{item.number}</span>
              </div>

              <h3 className="mb-5 text-2xl font-bold text-white transition group-hover:text-[#e87532]">
                {item.title}
              </h3>

              <p className="text-sm leading-7 text-gray-400">
                {item.description}
              </p>

              <div className="mt-8 h-px w-full bg-white/10 transition group-hover:bg-[#e87532]" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
