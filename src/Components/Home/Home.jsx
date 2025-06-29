import React from "react";
import Banner from "../BannerSection/Banner";
import FeaturedTasks from "../featured-tasks/FeaturedTasks";

const Home = () => {
  return (
    <div className="w-11/12 mx-auto">
      <Banner></Banner>
       <FeaturedTasks />
     
    </div>
  );
};

export default Home;
