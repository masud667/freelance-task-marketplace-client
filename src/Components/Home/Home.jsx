import React, { useState } from "react";
import Banner from "../BannerSection/Banner";
import FeaturedTasks from "../featured-tasks/FeaturedTasks";
import HowItWorksSection from "../HowItWorks/HowItWorksSection";
import TaskCategories from "../TaskCategories/TaskCategories";
import Footer from "../Footer/Footer";

const Home = () => {
  const [darkMode, setDarkMode] = useState(false);
  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
    }`}>
      <Banner />
      <FeaturedTasks />
      <HowItWorksSection />
      <TaskCategories />
      <Footer />

      {/* Fixed toggle button */}
      <div
        onClick={toggleTheme}
        className="fixed bottom-8 right-8 cursor-pointer bg-teal-600 p-3 rounded-full shadow-lg flex items-center space-x-2 select-none"
        title="Toggle Light/Dark Mode"
      >
        {darkMode ? (
          <>
            <span role="img" aria-label="sun" className="text-yellow-300 text-xl">
              🌞
            </span>
           
          </>
        ) : (
          <>
            <span role="img" aria-label="moon" className="text-gray-200 text-xl">
              🌙
            </span>
            
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
