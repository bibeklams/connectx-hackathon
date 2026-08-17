import React from "react";

const Hero = () => {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-black px-6 pt-20">
      {/* Background glow */}
      <div className="absolute left-1/2 top-1/3 -z-0 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/20 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
            🚀 ConnectX Hackathon 2026
          </div>

          {/* Heading */}
          <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Build the Future.
            <span className="block text-violet-500">
              Create Something Amazing.
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
            Join developers, designers, and innovators to solve real-world
            problems, build innovative solutions, and compete for exciting
            prizes.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#register"
              className="w-full rounded-lg bg-violet-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-violet-700 sm:w-auto"
            >
              Register Now →
            </a>

            <a
              href="#about"
              className="w-full rounded-lg border border-white/15 px-7 py-3.5 text-sm font-semibold text-gray-300 transition hover:border-white/30 hover:text-white sm:w-auto"
            >
              Learn More
            </a>
          </div>

          {/* Event Info */}
          <div className="mx-auto mt-14 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
              <p className="text-2xl font-bold text-white">48H</p>
              <p className="mt-1 text-sm text-gray-400">Duration</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
              <p className="text-2xl font-bold text-white">4</p>
              <p className="mt-1 text-sm text-gray-400">Max Team Size</p>
            </div>

            <div className="col-span-2 rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm sm:col-span-1">
              <p className="text-2xl font-bold text-white">2026</p>
              <p className="mt-1 text-sm text-gray-400">Hackathon</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
