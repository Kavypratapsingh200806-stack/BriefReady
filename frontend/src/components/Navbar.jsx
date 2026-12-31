
import { Link } from "react-router-dom";
import { ArrowUpRight, Layers3 } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/70 bg-[#fafaf9]/90 backdrop-blur-xl">
      <nav className="page-container flex h-[76px] items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#635bff] text-white">
            <Layers3 size={19} strokeWidth={2.2} />
          </div>
          <span className="font-display text-xl font-extrabold tracking-tight">
            Brief<span className="text-[#635bff]">Ready.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-9 text-sm font-medium text-neutral-600 md:flex">
          <a href="#features" className="transition hover:text-[#635bff]">
            Features
          </a>
          <a href="#how-it-works" className="transition hover:text-[#635bff]">
            How it works
          </a>
          <a href="#about" className="transition hover:text-[#635bff]">
            About
          </a>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="hidden text-sm font-semibold text-neutral-700 transition hover:text-[#635bff] sm:block"
          >
            Log in
          </Link>
          <Link to="/signup" className="primary-button">
            Get started <ArrowUpRight size={16} />
          </Link>
        </div>
      </nav>
    </header>
  );
}
