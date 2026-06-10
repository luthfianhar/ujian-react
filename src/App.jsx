import Navbar from "./components/Navbar";
import profile from "./assets/luthfi.jpg";

export default function App() {
  return (
    <div className="bg-black min-h-screen font-jakarta">
      <Navbar />

      <main className="flex flex-col items-center justify-center text-center min-h-screen px-6">

        {/* Foto Profil Blob */}
        <div className="relative mb-10">
          <div className="absolute inset-0 bg-amber-400 blur-3xl opacity-20 rounded-[40%_60%_55%_45%/40%_40%_60%_60%]"></div>

          <img
            src={profile}
            alt="Foto Profil Luthfi Anhar"
            className="
              w-72
              h-80
              object-cover
              border-4
              border-amber-400
              shadow-2xl
              rounded-[40%_60%_55%_45%/40%_40%_60%_60%]
              relative
              z-10
            "
          />
        </div>

        {/* Nama */}
        <h1 className="text-white text-5xl md:text-7xl font-bold mb-4">
          LUTHFI <span className="text-amber-400">ANHAR</span>
        </h1>

        {/* Profesi */}
        <h2 className="text-2xl md:text-3xl font-semibold text-zinc-300 mb-6">
          Frontend <span className="text-amber-400">Developer</span>
        </h2>

        {/* Deskripsi */}
        <p className="max-w-2xl text-zinc-400 text-lg leading-relaxed mb-8">
          Pelajar yang antusias mempelajari teknologi dan pengembangan
          perangkat lunak. Terampil dalam pemrograman web menggunakan React,
          Tailwind CSS, JavaScript, Node.js, dan senang menyelesaikan tantangan
          dengan solusi kreatif.
        </p>

        {/* Button Portfolio */}
        <a
          href="https://luthfianhar.github.io/portfolio/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-amber-400 hover:bg-amber-500 text-black font-semibold px-8 py-4 rounded-full transition duration-300 inline-block"
        >
          View Portfolio
        </a>

      </main>
    </div>
  );
}