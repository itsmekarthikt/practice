import React from "react";
import PDFUploader from "./PDFUploader";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0c0924] px-6 py-20"
    >
      {/* Background Glow */}
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-purple-700/20 blur-3xl"></div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

        {/* Left Content */}
        <div>
          {/* AI Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-5 py-2 text-sm font-medium text-purple-200">
            ✨ Powered by Generative AI
          </div>

          {/* Heading */}
          <h1 className="mb-6 text-5xl font-bold leading-tight text-white md:text-6xl">
            Chat with Your <br />
            Documents{" "}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Using AI
            </span>
          </h1>

          {/* Description */}
          <p className="mb-8 max-w-xl text-lg leading-relaxed text-gray-300">
            Upload a PDF and ask questions to get instant, contextual answers
            with page references, powered by RAG and Large Language Models.
          </p>

          {/* Features */}
          <div className="mb-10 space-y-4">
            {[
              "Ask questions about any PDF",
              "Get clear, contextual answers",
              "See source page references",
              "Works with long documents",
            ].map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-sm text-white">
                  ✓
                </span>
                <span className="text-gray-200">{feature}</span>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <Link
                to="/chat"
                className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-4 font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:scale-105"
                >
                Try Now →
            </Link>

            <a
              href="#how-it-works"
              className="rounded-xl border border-purple-400/50 px-8 py-4 font-semibold text-white transition hover:bg-purple-500/10"
            >
              ▶ Watch Demo
            </a>
          </div>
        </div>

       {/* PDF Upload Section */}
        <div
            id="upload"
            className="rounded-3xl border border-purple-500/30 bg-white/5 p-6 shadow-2xl shadow-purple-900/20 backdrop-blur-xl">
            <PDFUploader />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;