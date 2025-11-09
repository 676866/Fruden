export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-6 backdrop-blur-md bg-white/5 fixed w-full top-0 z-50 border-b border-white/10">
      <h1 className="text-2xl font-heading text-primary tracking-widest">
        FRUDEN
      </h1>
      <div className="space-x-8 hidden md:flex">
        <a href="#features" className="hover:text-primary transition">
          Features
        </a>
        <a href="#how" className="hover:text-primary transition">
          How It Works
        </a>
        <a href="#contact" className="hover:text-primary transition">
          Contact
        </a>
      </div>
      <div className="space-x-4">
        <a
          href="/login"
          className="px-4 py-2 rounded-lg border border-primary text-primary hover:bg-primary hover:text-dark transition"
        >
          Login
        </a>
        <a
          href="/register"
          className="px-4 py-2 rounded-lg bg-primary text-dark hover:bg-secondary hover:text-white transition"
        >
          Register
        </a>
      </div>
    </nav>
  );
}
