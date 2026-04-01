import { useState } from "react";

const ContactForm = ({ darkMode, variant = "hero" }) => {
  const [submitted, setSubmitted] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");

  const isHero = variant === "hero";

  const inputClassName = isHero
    ? `w-full rounded-lg px-4 py-3 outline-none transition appearance-none ${
        darkMode
          ? "bg-black/28 text-theme-text placeholder-white/50 focus:ring-2 focus:ring-white/15"
          : "bg-white/24 text-theme-light-text placeholder-black/40 focus:ring-2 focus:ring-white/20"
      }`
    : `w-full rounded-lg px-4 py-3 focus:outline-none focus:ring-2 transition ${
        darkMode
          ? "bg-black/25 text-white placeholder-white/30 focus:ring-white/30"
          : "bg-white text-gray-900 placeholder-gray-500 focus:ring-gray-200"
      }`;

  const labelClassName = isHero
    ? `block text-sm font-medium mb-1 ${darkMode ? "text-theme-text/90" : "text-white/90"}`
    : `block text-sm font-medium mb-1 ${darkMode ? "text-gray-200" : "text-gray-800"}`;

  const buttonClassName = isHero
    ? `w-full py-3 rounded-lg font-medium shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${
        darkMode
          ? "bg-black/22 hover:bg-black/30 text-white"
          : "bg-white/24 hover:bg-white/30 text-white"
      }`
    : `w-full py-3 rounded-lg font-medium shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${
        darkMode
          ? "bg-black/22 hover:bg-black/30 text-white"
          : "bg-white hover:bg-gray-100 text-gray-900"
      }`;

  const formatPhoneNumber = (e) => {
    const input = e.target.value.replace(/\D/g, "").substring(0, 10);
    let formattedNumber = input;

    if (input.length > 6) {
      formattedNumber = `${input.substring(0, 3)}-${input.substring(3, 6)}-${input.substring(6, 10)}`;
    } else if (input.length > 3) {
      formattedNumber = `${input.substring(0, 3)}-${input.substring(3, 6)}`;
    }

    setPhoneNumber(formattedNumber);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);

    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData).toString(),
      });

      if (!res.ok) {
        throw new Error(`Network response was not ok: ${res.status}`);
      }

      setSubmitted(true);
      setPhoneNumber("");
      form.reset();
    } catch (err) {
      console.error("Error sending message:", err);
    }
  };

  if (submitted) {
    return (
      <div className={`text-center ${isHero ? "" : "p-10"}`}>
        <h2 className={`text-2xl font-semibold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}>
          Thank you!
        </h2>
        <p className={darkMode ? "text-gray-300" : "text-gray-700"}>
          Your message has been sent successfully. We&apos;ll get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form
      name="contact"
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      {isHero && (
        <div>
          <h2 className={`text-xl font-semibold ${darkMode ? "text-white" : "text-white/90"}`}>
            Request a Free Estimate
          </h2>
          <p className={`text-sm mt-1 ${darkMode ? "text-gray-300" : "text-white/90"}`}>
            Most replies are sent within one business day.
          </p>
        </div>
      )}

      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>
          Don&apos;t fill this out if you&apos;re human: <input name="bot-field" />
        </label>
      </p>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClassName}>First Name</label>
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            required
            className={inputClassName}
          />
        </div>
        <div>
          <label className={labelClassName}>Last Name</label>
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            required
            className={inputClassName}
          />
        </div>
      </div>

      <div>
        <label className={labelClassName}>Phone Number</label>
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          required
          value={phoneNumber}
          onChange={formatPhoneNumber}
          maxLength="12"
          className={inputClassName}
        />
      </div>

      <div>
        <label className={labelClassName}>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          required
          className={inputClassName}
        />
      </div>

      <div>
        <label className={labelClassName}>Message</label>
        <textarea
          name="message"
          rows="4"
          placeholder={isHero ? "Message" : "Tell us about your project..."}
          required
          className={inputClassName}
        />
      </div>

      <button type="submit" className={buttonClassName}>
        Send
      </button>
    </form>
  );
};

export default ContactForm;