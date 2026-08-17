import React from "react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <a href="#" className="text-2xl font-bold tracking-tight text-white">
          CONNECT<span className="text-violet-500">X</span>
        </a>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="#about"
            className="text-sm text-gray-300 transition hover:text-white"
          >
            About
          </a>

          <a
            href="#tracks"
            className="text-sm text-gray-300 transition hover:text-white"
          >
            Tracks
          </a>

          <a
            href="#timeline"
            className="text-sm text-gray-300 transition hover:text-white"
          >
            Timeline
          </a>

          <a
            href="#prizes"
            className="text-sm text-gray-300 transition hover:text-white"
          >
            Prizes
          </a>
        </nav>

        {/* Register Button */}
        <a
          href="#register"
          className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
        >
          Register Now
        </a>
      </div>
    </header>
  );
};

export default Header;
