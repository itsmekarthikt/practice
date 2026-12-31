import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import HowItWorks from "../components/HowItWorks";

function Home() {
  return (
    <div className="min-h-screen bg-[#0c0924]">
      <Navbar />
      <main>
        <HeroSection />
        <HowItWorks />
      </main>
    </div>
  );
}

export default Home;