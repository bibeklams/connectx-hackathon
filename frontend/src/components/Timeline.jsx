import React from "react";

const Timeline = () => {
  const events = [
    {
      date: "01",
      title: "Registration Opens",
      description: "Register your team and secure your spot in the hackathon.",
    },
    {
      date: "02",
      title: "Hackathon Begins",
      description:
        "The challenge starts. Meet your teammates and start building your solution.",
    },
    {
      date: "03",
      title: "Project Submission",
      description:
        "Complete your project and submit your final solution before the deadline.",
    },
    {
      date: "04",
      title: "Judging",
      description:
        "Our judges evaluate projects based on innovation, impact, technical execution, and presentation.",
    },
    {
      date: "05",
      title: "Winners Announced",
      description:
        "The best teams are announced and the winners receive their prizes.",
    },
  ];

  return (
    <section id="timeline" className="bg-black px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-500">
            Event Schedule
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Hackathon
            <span className="text-violet-500"> Timeline</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-400 sm:text-lg">
            Follow the journey from registration to the final announcement.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-16">
          {/* Vertical line */}
          <div className="absolute left-5 top-0 h-full w-px bg-white/10 sm:left-1/2 sm:-translate-x-1/2" />

          <div className="space-y-12">
            {events.map((event, index) => (
              <div
                key={event.date}
                className={`relative flex items-start gap-6 sm:gap-0 ${
                  index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div className="ml-14 w-full sm:ml-0 sm:w-1/2 sm:px-10">
                  <div
                    className={`rounded-2xl border border-white/10 bg-zinc-950 p-6 transition hover:border-violet-500/40 ${
                      index % 2 === 0 ? "sm:text-right" : "sm:text-left"
                    }`}
                  >
                    <span className="text-sm font-semibold text-violet-500">
                      STEP {event.date}
                    </span>

                    <h3 className="mt-2 text-xl font-semibold text-white">
                      {event.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-gray-400">
                      {event.description}
                    </p>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="absolute left-5 top-6 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full bg-violet-500 ring-4 ring-black sm:left-1/2" />

                {/* Empty side */}
                <div className="hidden w-1/2 sm:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
