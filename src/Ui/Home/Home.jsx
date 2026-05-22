import React from "react";
import Navbar from "./navbar";
import Featured from "./featuredwritings";
import ExploreCategories from "./explorecategories";
import About from "./about";
import Footer from "./footer";

const Home = () => {
  return (
    <div>
      <Navbar/>
      <Featured />
      <ExploreCategories />
      <About />
      <Footer />
    </div>
  );
};

export default Home;
