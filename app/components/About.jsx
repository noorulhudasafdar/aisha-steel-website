
export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#191e21] px-6 py-28 md:px-16 lg:px-24"
    >
      <div className="mx-auto grid max-w-[1400px] items-center gap-16 lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <div>
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[2px] w-12 bg-[#e87532]" />
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#e87532]">
              About Aisha Steel
            </span>
          </div>

          <h2 className="text-4xl font-black leading-tight md:text-6xl">
            SHAPING STEEL.
            <br />
            <span className="text-[#e87532]">BUILDING TOMORROW.</span>
          </h2>

          <p className="mt-8 text-base leading-8 text-gray-400">
            Aisha Steel Mills Limited is a steel manufacturing company
            focused on producing quality flat steel products for
            industrial and commercial applications.
          </p>

          <p className="mt-5 text-base leading-8 text-gray-400">
            Through modern manufacturing practices and a commitment
            to quality, the company contributes to the development
            of Pakistan's industrial sector.
          </p>

          <a
            href="#manufacturing"
            className="mt-9 inline-flex items-center gap-4 border-b border-[#e87532] pb-3 text-sm font-bold uppercase tracking-widest text-white transition hover:text-[#e87532]"
          >
            Discover Our Journey <span>↗</span>
          </a>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative">
          <div className="absolute -right-5 -top-5 h-32 w-32 border-r-2 border-t-2 border-[#e87532]" />

          <div className="relative h-[350px] overflow-hidden md:h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1200&q=85"
              alt="Industrial steel manufacturing facility"
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101315]/50 to-transparent" />
          </div>

          <div className="absolute -bottom-8 -left-5 bg-[#e87532] p-7 md:p-9">
            <p className="text-4xl font-black text-white">ASML</p>
            <p className="mt-2 text-xs font-bold uppercase tracking-widest text-white/80">
              Aisha Steel Mills Limited
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
