export default function Navbar() {
  return (
    <nav className="w-full absolute top-0 left-0 px-8 py-6 flex justify-between items-center">
      <h1 className="text-white font-bold text-xl">
        <span className="text-amber-400">LA</span>.ANHAR
      </h1>

      <ul className="hidden md:flex gap-8 text-zinc-300">
        <li className="hover:text-amber-400 cursor-pointer">Home</li>
        <li className="hover:text-amber-400 cursor-pointer">About</li>
        <li className="hover:text-amber-400 cursor-pointer">Projects</li>
        <li className="hover:text-amber-400 cursor-pointer">Contact</li>
      </ul>
    </nav>
  );
}