import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Mark R.",
    location: "Scotch Plains, NJ",
    project: "Hardwood Refinishing",
    text: "The floors came out better than we imagined. The team was on time, clean, and walked us through each step.",
  },
  {
    name: "Lisa M.",
    location: "Westfield, NJ",
    project: "LVP Installation",
    text: "Great communication from estimate to final walkthrough. The install was precise and the finish looks premium.",
  },
  {
    name: "Anthony G.",
    location: "Cranford, NJ",
    project: "Floor Repair + Recoat",
    text: "They repaired damaged boards perfectly and blended everything seamlessly. Honest pricing and excellent craftsmanship.",
  },
];

const TestimonialsSection = ({ darkMode }) => {
  return (
    <section
      id="testimonials"
      className={`py-20 transition-colors duration-400 ${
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
          <p className={`text-sm uppercase tracking-[0.2em] mb-2 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
            Social Proof
          </p>
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}>
            What Clients Say
          </h2>
          <p className={`${darkMode ? "text-gray-300" : "text-gray-600"} max-w-2xl mx-auto`}>
            Homeowners and businesses across Union County choose us for clean workmanship, reliable timelines, and lasting results.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <motion.article
              key={`${item.name}-${item.project}`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              viewport={{ once: true }}
              className={`rounded-2xl p-6 border transition-all duration-300 hover:scale-[1.01] ${
                darkMode
                  ? "bg-[#1f1f1f] border-gray-700/40 shadow-xl shadow-black/60"
                  : "bg-gray-50 border-gray-200 shadow-xl shadow-gray-400/30"
              }`}
            >
              <div className="flex gap-1 mb-4 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>

              <p className={`leading-relaxed mb-4 ${darkMode ? "text-gray-200" : "text-gray-700"}`}>
                "{item.text}"
              </p>

              <p className={`font-semibold ${darkMode ? "text-white" : "text-gray-900"}`}>{item.name}</p>
              <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{item.location}</p>
              <p className={`text-sm mt-1 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>{item.project}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;