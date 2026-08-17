import React from "react";

const About = () => {
  return (
    <section id="about" className="bg-black px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-500">
            About the Hackathon
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Turn Ideas Into
            <span className="text-violet-500"> Reality</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-400 sm:text-lg">
            ConnectX Hackathon brings together ambitious developers, designers,
            and problem solvers to build meaningful solutions to real-world
            challenges.
          </p>
        </div>

        {/* Content */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {/* Card 1 */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 transition hover:border-violet-500/40">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-2xl">
              💡
            </div>

            <h3 className="text-xl font-semibold text-white">
              Solve Real Problems
            </h3>

            <p className="mt-3 text-sm leading-6 text-gray-400">
              Identify meaningful problems and create practical technology
              solutions that can make a real difference.
            </p>
          </div>

          {/* Card 2 */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 transition hover:border-violet-500/40">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-2xl">
              ⚡
            </div>

            <h3 className="text-xl font-semibold text-white">
              Build & Innovate
            </h3>

            <p className="mt-3 text-sm leading-6 text-gray-400">
              Turn your ideas into working prototypes while experimenting with
              modern technologies and creative approaches.
            </p>
          </div>

          {/* Card 3 */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 transition hover:border-violet-500/40">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-2xl">
              🤝
            </div>

            <h3 className="text-xl font-semibold text-white">
              Collaborate & Learn
            </h3>

            <p className="mt-3 text-sm leading-6 text-gray-400">
              Work with your team, learn from other builders, exchange ideas,
              and grow your skills throughout the event.
            </p>
          </div>
        </div>

        {/* Bottom Highlight */}
        <div className="mt-8 rounded-2xl border border-violet-500/20 bg-violet-500/5 p-8 text-center">
          <p className="text-base leading-7 text-gray-300 sm:text-lg">
            Whether you're an experienced developer or participating in your
            first hackathon, ConnectX is a place to{" "}
            <span className="font-semibold text-white">
              build, experiment, and create.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
