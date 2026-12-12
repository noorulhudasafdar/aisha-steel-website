
import Navbar from "./components/Navbar";
import About from "./components/About";
import Products from "./components/Products";
import Manufacturing from "./components/Manufacturing";
import Sustainability from "./components/Sustainability";
import News from "./components/News";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main>
      <Navbar />

      {/* HOME SECTION */}
      <section
        id="home"
        className="relative flex min-h-screen items-center bg-cover bg-center px-6 md:px-12"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(16,19,21,0.95), rgba(16,19,21,0.45)), url('https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=2000&q=90')",
        }}
      >
        <div className="mx-auto w-full max-w-[1400px] pt-24">
          <p className="mb-6 text-sm font-bold uppercase tracking-[0.4em] text-[#e87532]">
            Aisha Steel Mills Limited
          </p>

          <h1 className="max-w-5xl text-5xl font-black uppercase leading-tight text-white md:text-7xl lg:text-8xl">
            Built on Strength.
            <br />
            <span className="text-[#e87532]">
              Driven by Innovation.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-gray-300">
            Exploring the strength of steel through technology,
            manufacturing and industrial progress.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#products"
              className="bg-[#e87532] px-8 py-4 text-sm font-bold uppercase tracking-wider text-white hover:bg-white hover:text-black"
            >
              Explore Products ↗
            </a>

            <a
              href="#about"
              className="border border-white/40 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white hover:border-[#e87532] hover:text-[#e87532]"
            >
              Discover Us
            </a>
          </div>

          <div className="mt-16 flex flex-wrap gap-12 border-t border-white/20 pt-8">
            <div>
              <p className="text-3xl font-black text-white">700K</p>
              <p className="mt-2 text-xs uppercase tracking-widest text-gray-400">
                Annual Capacity*
              </p>
            </div>

            <div>
              <p className="text-3xl font-black text-white">CRC</p>
              <p className="mt-2 text-xs uppercase tracking-widest text-gray-400">
                Cold Rolled Coil
              </p>
            </div>

            <div>
              <p className="text-3xl font-black text-white">GI</p>
              <p className="mt-2 text-xs uppercase tracking-widest text-gray-400">
                Galvanized Iron
              </p>
            </div>
          </div>

          <p className="mt-5 text-xs text-gray-500">
            *Capacity figure to be verified against official company information.
          </p>
        </div>
      </section>

      {/* ABOUT */}
      <About />

      {/* PRODUCTS */}
      <Products />

      {/* MANUFACTURING */}
      <Manufacturing />

      {/* SUSTAINABILITY */}
      <Sustainability />

      {/* NEWS */}
      <News />

      {/* CONTACT */}
      <Contact />
    </main>
  );
}
