import React from "react";

const steps = [
  {
    number: "01",
    icon: "📄",
    title: "Upload PDF",
    description:
      "Upload your PDF documents securely and get them ready for AI-powered conversations.",
  },
  {
    number: "02",
    icon: "✨",
    title: "Ask Questions",
    description:
      "Ask questions in natural language and explore information from your documents.",
  },
  {
    number: "03",
    icon: "💬",
    title: "Get AI Answers",
    description:
      "Receive contextual AI-generated answers with references to the original PDF pages.",
  },
];

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#0c0924] px-6 py-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute right-0 top-10 h-80 w-80 rounded-full bg-purple-600/10 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-5 py-2 text-sm font-medium text-purple-300">
            Simple & Powerful
          </span>

          <h2 className="mb-5 text-4xl font-bold text-white md:text-5xl">
            How It{" "}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Works
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-lg text-gray-400">
            Get meaningful answers from your documents in three simple steps.
          </p>
        </div>

        {/* Steps */}
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="group relative rounded-3xl border border-purple-500/20 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-purple-400/60 hover:bg-purple-500/10 hover:shadow-xl hover:shadow-purple-900/20"
            >
              {/* Step Number */}
              <span className="absolute right-7 top-7 text-5xl font-bold text-purple-400/20">
                {step.number}
              </span>

              {/* Icon */}
              <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600/30 to-blue-600/30 text-4xl shadow-lg shadow-purple-900/20">
                {step.icon}
              </div>

              {/* Title */}
              <h3 className="mb-4 text-2xl font-bold text-white">
                {step.title}
              </h3>

              {/* Description */}
              <p className="leading-relaxed text-gray-400">
                {step.description}
              </p>

              {/* Bottom Accent */}
              <div className="mt-8 h-1 w-16 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300 group-hover:w-28"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;