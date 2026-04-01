import { useState, useEffect } from "react";
import "yet-another-react-lightbox/styles.css";
import "./index.css";

import AboutSection from "./components/AboutSection";
import GallerySection from "./components/GallerySection";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import ServicesSection from "./components/ServicesSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer"
import TestimonialsSection from "./components/TestimonialsSection";

// --- Helper function to determine the initial mode (System Check Only) ---
const getInitialMode = () => {
  // Check for system preference only
  if (typeof window !== 'undefined' && window.matchMedia) {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark; 
  }
  // Default to false (light mode)
  return false; 
};
// ---------------------------------------------------

const SectionDivider = ({ darkMode }) => (
  <div className={`px-6 ${darkMode ? "bg-[#171717]" : "bg-white"}`}>
    <div
      className={`container mx-auto h-px ${
        darkMode
          ? "bg-linear-to-r from-transparent via-gray-600/70 to-transparent"
          : "bg-linear-to-r from-transparent via-gray-300/90 to-transparent"
      }`}
    />
  </div>
);

const App = () => {
  // Initialize state using the helper function
  const [darkMode, setDarkMode] = useState(getInitialMode());

  // Effect to apply the 'dark' class to the HTML tag AND listen for system changes
  useEffect(() => {
    const root = window.document.documentElement;
    
    // Apply initial state
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    
    // Listen for system preference changes (e.g., user changes OS theme while app is open)
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = (e) => {
        // Update state based on system change
        setDarkMode(e.matches);
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    
    // Cleanup the listener when the component unmounts
    return () => mediaQuery.removeEventListener('change', handleSystemChange);

  }, [darkMode]); // Dependency array includes darkMode to ensure initial class application

  return (
    <div
      className={`
        bg-theme-light-bg-main 
        dark:bg-[#121212] 
        transition-colors duration-400
      `}
    >
      <Navbar darkMode={darkMode} /> 
      <HeroSection darkMode={darkMode} />
      <AboutSection darkMode={darkMode} />

      <SectionDivider darkMode={darkMode} />

      <ServicesSection darkMode={darkMode} />

      <SectionDivider darkMode={darkMode} />

      <GallerySection darkMode={darkMode} />

      <SectionDivider darkMode={darkMode} />
      
      <ContactSection darkMode={darkMode} />

      <SectionDivider darkMode={darkMode} />

      <TestimonialsSection darkMode={darkMode} />

      <SectionDivider darkMode={darkMode} />

      <Footer darkMode={darkMode} />
    </div>
  );
};

export default App;