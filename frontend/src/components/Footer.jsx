import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-black px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
          {/* Logo */}
          <div>
            <p className="text-lg font-bold text-white">
              CONNECT<span className="text-violet-500">X</span>
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Build. Create. Innovate.
            </p>
          </div>

          {/* Copyright */}
          <p className="text-center text-sm text-gray-500">
            © 2026 ConnectX Hackathon. All rights reserved.
          </p>

          {/* Social / Contact */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-sm text-gray-500 transition hover:text-white"
            >
              Instagram
            </a>

            <a
              href="#"
              className="text-sm text-gray-500 transition hover:text-white"
            >
              LinkedIn
            </a>

            <a
              href="#"
              className="text-sm text-gray-500 transition hover:text-white"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
