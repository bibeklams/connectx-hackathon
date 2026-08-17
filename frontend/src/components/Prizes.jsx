import React from "react";

const Prizes = () => {
  const prizes = [
    {
      position: "1st",
      title: "Grand Prize",
      amount: "$1,000",
      description: "For the team with the most innovative overall solution.",
    },
    {
      position: "2nd",
      title: "Runner Up",
      amount: "$500",
      description:
        "For an outstanding project with strong execution and impact.",
    },
    {
      position: "3rd",
      title: "Second Runner Up",
      amount: "$250",
      description: "For an impressive and creative technical solution.",
    },
  ];

  return (
    <section id="prizes" className="bg-zinc-950 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-500">
            Rewards
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Compete for
            <span className="text-violet-500"> Prizes</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-400 sm:text-lg">
            Build something amazing, compete with talented teams, and get
            rewarded for your innovation.
          </p>
        </div>

        {/* Prize Cards */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {prizes.map((prize) => (
            <div
              key={prize.position}
              className="group rounded-2xl border border-white/10 bg-black p-8 text-center transition duration-300 hover:-translate-y-2 hover:border-violet-500/50"
            >
              {/* Position */}
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-violet-500/30 bg-violet-500/10">
                <span className="font-bold text-violet-400">
                  {prize.position}
                </span>
              </div>

              {/* Title */}
              <h3 className="mt-6 text-xl font-semibold text-white">
                {prize.title}
              </h3>

              {/* Amount */}
              <p className="mt-4 text-4xl font-extrabold text-violet-500">
                {prize.amount}
              </p>

              {/* Description */}
              <p className="mt-4 text-sm leading-6 text-gray-400">
                {prize.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional Rewards */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-black p-8 text-center">
          <h3 className="text-lg font-semibold text-white">
            More Than Just Prizes
          </h3>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-400">
            Winners and participants can also gain recognition, certificates,
            networking opportunities, mentorship, and valuable experience.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Prizes;
