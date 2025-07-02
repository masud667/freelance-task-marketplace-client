import React from "react";
import Banner from "../BannerSection/Banner";
import FeaturedTasks from "../featured-tasks/FeaturedTasks";
import HowItWorksSection from "../HowItWorks/HowItWorksSection";
import TaskCategories from "../TaskCategories/TaskCategories";
import Footer from "../Footer/Footer";

const Home = () => {
  return (
    <div >
      <Banner></Banner>
       <FeaturedTasks />
     <HowItWorksSection></HowItWorksSection>
     <TaskCategories></TaskCategories>
     <Footer></Footer>
    </div>
  );
};

export default Home;
