import { useEffect } from "react";
import { motion } from "framer-motion";

const TestimonialsSection = ({ darkMode }) => {
  useEffect(() => {
    const scriptSrc = "https://featurable.com/assets/bundle.js";
    const existingScript = document.querySelector(`script[src="${scriptSrc}"]`);

    if (existingScript) {
      return;
    }

    const script = document.createElement("script");
    script.src = scriptSrc;
    script.defer = true;
    script.charset = "UTF-8";
    document.body.appendChild(script);
  }, []);

  return (
    <section
      id="testimonials"
      className={`py-24 md:py-28 transition-colors duration-400 ${
        darkMode ? "bg-[#121212]" : "bg-white"
      }`}
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}>
            Customer Feedback
          </h2>
          <p className={`${darkMode ? "text-gray-300" : "text-gray-600"} max-w-2xl mx-auto`}>
            Homeowners and businesses across Union County choose us for clean workmanship, reliable timelines, and lasting results.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <div
            id="featurable-a9befabc-7aa6-4e5e-b5c4-d0aa17fd274f"
            data-featurable-async=""
            className="min-h-48"
          />
        </motion.div>

        <div className="mt-6 text-center">
          <a
            href="https://www.google.com/search?q=Jersey+Wood+Flooring"
            target="_blank"
            rel="noopener noreferrer"
            className={`text-sm font-medium underline underline-offset-4 ${
              darkMode ? "text-gray-300 hover:text-white" : "text-gray-700 hover:text-gray-900"
            }`}
          >
            Read more reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;