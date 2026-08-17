import React from "react";

const Tracks = () => {
  const tracks = [
    {
      number: "01",
      title: "Artificial Intelligence",
      description:
        "Build intelligent solutions using AI and machine learning to solve real-world problems.",
    },
    {
      number: "02",
      title: "Web & Mobile",
      description:
        "Create modern web or mobile applications that deliver useful and innovative experiences.",
    },
    {
      number: "03",
      title: "FinTech",
      description:
        "Develop technology-driven solutions that improve financial services and accessibility.",
    },
    {
      number: "04",
      title: "Open Innovation",
      description:
        "Have your own idea? Build something unique and demonstrate your creativity and technical skills.",
    },
  ];

  return (
    <section id="tracks" className="bg-zinc-950 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-500">
            Explore
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Choose Your
            <span className="text-violet-500"> Track</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-400 sm:text-lg">
            Pick a challenge that matches your skills and interests, then work
            with your team to build something impactful.
          </p>
        </div>

        {/* Tracks */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {tracks.map((track) => (
            <div
              key={track.number}
              className="group rounded-2xl border border-white/10 bg-black p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-500/50"
            >
              <div className="flex items-start justify-between">
                <span className="text-sm font-medium text-violet-500">
                  {track.number}
                </span>

                <span className="text-gray-600 transition group-hover:text-violet-500">
                  ↗
                </span>
              </div>

              <h3 className="mt-8 text-xl font-semibold text-white sm:text-2xl">
                {track.title}
              </h3>

              <p className="mt-3 max-w-lg text-sm leading-6 text-gray-400">
                {track.description}
              </p>

              <div className="mt-6 h-px w-full bg-white/10" />

              <p className="mt-4 text-sm font-medium text-gray-500 transition group-hover:text-violet-400">
                Explore track →
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tracks;
