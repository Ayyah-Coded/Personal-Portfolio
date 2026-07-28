import FadeIn from "../animations/FadeIn";
import { PERSONAL_INFO, STATS } from "../../utils/constants"
import { scrollToSection } from "../../hooks/useScrollSpy";
import RadialGradientBackground from "../backgrounds/RadialGradientBackground";


import { ChevronDown, Star } from "lucide-react";
import { SiMongodb, SiNextdotjs, SiNodedotjs, SiReact, SiTailwindcss } from "react-icons/si";



const Hero = () => {
  return (
    <section className="relative pt-20 min-h-screen flex items-center overflow-hidden bg-black">
      <RadialGradientBackground variant="hero" />


      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:h-[500px] gap-4 items-start">
          {/* Left Column - Content */}
          <div className="text-left">
            <FadeIn delay={0} >
              <div
                className="inline-flex items-center gap-2.5 px-[18px] py-[11px] mb-4 
                  bg-linear-to-r via-primary/15 to-primary/20 border border-primary/20 rounded-full"
              >
                <Star className="w-4 h-4 text-white fill-white" />
                <span className="text-xs md:text-sm text-white tracking-[1.2px]">
                  {PERSONAL_INFO.title} | Based in {PERSONAL_INFO.location}
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={100}>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-normal text-white mb-6 leading-tight">
                FULL-STACK DEVELOPER PORTFOLIO
              </h1>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="text-lg text-white/70 max-w-[550px] mb-8">
                Fullstack Developer building scalable web platforms, distributed backend systems, AI-powered applications and modern cloud-native experiences, transforming ideas into exceptional digital experiences
              </p>
            </FadeIn>

            <FadeIn delay={300}>
              <button
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-0 mb-12 group"
              >
                <div
                  className="relative z-10 bg-white text-[#212121] rounded-[17px] 
                    px-[26px] py-[13px] text-base font-medium border border-white"
                >
                  Get in Touch
                </div>
              </button>
            </FadeIn>

            <FadeIn delay={400}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-10 max-w-full">
                {STATS.map((stat, i) => (
                  <div key={i} className="text-left border-r border-white/50 pr-10 last:border-r-0">
                    <div className="text-2xl font-normal text-primary mb-[8px] font-mono">
                      {stat.value}
                    </div>
                    <p className="text-sm text-white leading-snug">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right Column - My Image */}
          <FadeIn delay={200}>
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl h-[500px] max-w-[500px] ml-auto group">
                <div className="absolute inset-0 rounded-2xl overflow-hidden">
                  <div className="absolute inset-[-2px]  bg-linear-to-r from-primary/20 via-primary/10 to-primary animate-spin-slow rounded-2xl"></div>
                </div>

                {/* Image Container */}
                <div className="relative rounded-2xl overflow-hidden m-[1px] h-[calc(100%-2px)]">
                  <img
                    src="/developer-portrait.jpg"
                    alt="Ayyah Portrait"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Technology Logos */}
                <div className="absolute bottom-3 left-2 z-20">
                  <FadeIn delay={500}>
                    <div
                      className="flex items-center gap-4 bg-black/40 backdrop-blur-sm border border-white/10 rounded-full px-6 py-3"
                    >
                      <div className="w-4 h-4 flex items-center justify-center hover:scale-110 transition-transform duration-300">
                        <SiReact className="w-full h-full text-primary" />
                      </div>
                      <div className="w-4 h-4 flex items-center justify-center hover:scale-110 transition-transform duration-300">
                        <SiNodedotjs className="w-full h-full text-primary" />
                      </div>
                      <div className="w-4 h-4 flex items-center justify-center hover:scale-110 transition-transform duration-300">
                        <SiNextdotjs className="w-full h-full text-primary" />
                      </div>
                      <div className="w-4 h-4 flex items-center justify-center hover:scale-110 transition-transform duration-300">
                        <SiTailwindcss className="w-full h-full text-primary" />
                      </div>
                      <div className="w-4 h-4 flex items-center justify-center hover:scale-110 transition-transform duration-300">
                        <SiMongodb className="w-full h-full text-primary" />
                      </div>
                    </div>
                  </FadeIn>
                </div>
              </div>
            </div>
          </FadeIn>

        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={() => scrollToSection('about')}
        className="absolute bottom-1 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <ChevronDown className="w-8 h-8 text-primary" />
      </button>
    </section>
  );
};

export default Hero;