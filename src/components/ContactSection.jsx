import { motion } from "framer-motion";
import { PhoneIcon, ChatBubbleBottomCenterTextIcon, EnvelopeIcon } from "@heroicons/react/24/solid";
import ContactForm from "./ContactForm";

const ContactSection = ({ darkMode }) => {
  return (
    <section
      id="contact"
      className={`pt-20 pb-20 transition-colors duration-400 ${
        darkMode ? "bg-[#171717]" : "bg-white"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            viewport={{ once: true }}
            className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}
          >
            Contact Us
          </motion.h2>

          <p className={`${darkMode ? "text-gray-400" : "text-gray-600"} max-w-2xl mx-auto`}>
            Have a question, need an estimate, or want to schedule a consultation?
            <br />
            Reach out — we’d love to hear from you. Most replies are sent within one business day.
          </p>
        </div>

        <div className="flex justify-center">
          <div
            className={`w-full max-w-2xl rounded-2xl p-8 transition-all duration-300 border hover:scale-[1.01] ${
              darkMode
                ? "bg-[#1f1f1f] border-gray-700/40 shadow-xl shadow-black/60"
                : "bg-gray-50 border-gray-200 shadow-xl shadow-gray-400/30"
            }`}
          >
            <ContactForm darkMode={darkMode} variant="contact" />
          </div>
        </div>

        {/* Contact Info */}
        <div className={`mt-16 text-center space-y-5 ${darkMode ? "text-white" : "text-gray-600"}`}>
          <p className="text-sm opacity-70">Prefer to reach out directly?</p>

          <p className="text-lg font-medium flex items-center justify-center gap-3">
            <PhoneIcon className={`h-5 w-5 ${darkMode ? "text-[#caced4]" : "text-gray-600"}`} />
            <a href="tel:+19088848213" className="hover:underline">+1 (908) 884-8213</a>
          </p>

          <p className="text-lg font-medium flex items-center justify-center gap-3">
            <ChatBubbleBottomCenterTextIcon className={`h-5 w-5 ${darkMode ? "text-[#caced4]" : "text-gray-600"}`} />
            Text or call for a quick response.
          </p>

          <p className="text-lg font-medium flex items-center justify-center gap-3">
            <EnvelopeIcon className={`h-5 w-5 ${darkMode ? "text-[#caced4]" : "text-gray-600"}`} />
            <a href="mailto:jerseywoodflooring@gmail.com" className="hover:underline">
              jerseywoodflooring@gmail.com
            </a>
          </p>
        </div>
      </div>

      {/* Hidden static form for Netlify detection */}
      <div style={{ display: "none" }}>
        <form
          name="contact"
          data-netlify="true"
          data-netlify-honeypot="bot-field"
        >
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

export default ContactSection;