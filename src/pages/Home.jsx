import React from "react";
import Banner from "../components/Banner";
import StatsCounter from "../components/StatsCounter";
import WhyChooseUs from "../components/WhyChooseUs";
import ContactUs from "../components/ContactUs";

const Home = () => {
  return (
    <div>
      <Banner />
      <StatsCounter />
      <WhyChooseUs />
      <ContactUs />
    </div>
  );
};

export default Home;
