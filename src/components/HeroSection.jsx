import { motion } from "framer-motion";
import ContactForm from "./ContactForm";

const HeroSection = ({ darkMode }) => {

  return (
    <section
      id="home"
      className={`relative min-h-screen bg-cover flex items-center text-center
        text-theme-light-text dark:text-theme-text
        bg-[url('/src/assets/hero-floor2.webp')]
      `}
    >
      {/* Overlay */}
      <div
        className={`absolute inset-0 transition-colors duration-400 ${
          darkMode ? "bg-black/70" : "bg-black/35"
        }`}
      />

      <div className="relative z-10 container mx-auto px-6 py-16 grid lg:grid-cols-2 gap-8 items-stretch space-y-10 lg:space-y-0">
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          viewport={{ once: true }}
          className="text-center lg:text-left h-full flex flex-col justify-center" 
        >
          <h1
            className={`text-3xl md:text-5xl font-bold leading-tight ${
              darkMode ? "text-white" : "text-white/90"
            }`}
          >
            Professional flooring installation and refinishing in Union County, NJ.
          </h1>

          <p
            className={`mt-4 text-base md:text-lg hidden lg:block ${
              darkMode ? "text-white" : "text-white/85"
            }`}
          >
            Licensed and insured team delivering hardwood, vinyl, laminate, and refinishing services with clean workmanship and reliable timelines.
          </p>

          <p
            className={`mt-4 text-base md:text-lg ${
              darkMode ? "text-white/90" : "text-white/90"
            }`}
          >
            Get a free estimate today and we’ll help you choose the right flooring for your home or business.
          </p>

          <div className="mt-8 hidden lg:flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            
            <a
              href="#gallery"
              className={`inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold border transition-all duration-300 hover:scale-[1.02] ${
                darkMode
                  ? "border-white/30 text-white hover:bg-white/10"
                  : "border-white/40 text-white hover:bg-white/10"
              }`}
            >
              View Recent Work
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 justify-center lg:justify-start">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${darkMode ? "bg-white/10 text-white" : "bg-white/20 text-white"}`}>
              Licensed & Insured
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${darkMode ? "bg-white/10 text-white" : "bg-white/20 text-white"}`}>
              20+ Years Experience
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${darkMode ? "bg-white/10 text-white" : "bg-white/20 text-white"}`}>
              Union County & Nearby
            </span>
          </div>



        </motion.div>

        {/* Form */}
        <div className="flex lg:justify-end w-full">
          <div className="w-full max-w-md">
            <div
              className={`backdrop-blur-xl p-8 rounded-2xl shadow-2xl text-left transition-all duration-300 hover:scale-[1.01] ${
                darkMode
                  ? "bg-black/25 text-theme-text border border-white/10"
                  : "bg-white/16 text-theme-light-text border border-white/20"
              }`}
              style={{ colorScheme: darkMode ? "dark" : "light" }}
            >
              <ContactForm darkMode={darkMode} variant="hero" />
            </div>

            <a
              href="#gallery"
              className={`mt-4 inline-flex w-full lg:hidden items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold border transition-all duration-300 hover:scale-[1.02] ${
                darkMode
                  ? "border-white/30 text-white hover:bg-white/10"
                  : "border-white/40 text-white hover:bg-white/10"
              }`}
            >
              View Recent Work
            </a>
          </div>
        </div>
      </div>

      {/* Hidden static form for Netlify detection */}
      <div style={{ display: "none" }}>
        <form name="contact" data-netlify="true" data-netlify-honeypot="bot-field">
          <input type="hidden" name="form-name" value="contact" />
          <input type="text" name="firstName" />
          <input type="text" name="lastName" />
          <input type="tel" name="phone" />
          <input type="email" name="email" />
          <textarea name="message"></textarea>
        </form>
      </div>
    </section>
  );
};

export default HeroSection;