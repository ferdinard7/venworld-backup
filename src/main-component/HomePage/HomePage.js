import React, { Fragment, useEffect, useState } from "react";
import Header from "../../components/header/Header";
import Hero from "../../components/hero/hero";
import FeaturesSection from "../../components/FeaturesSection/FeaturesSection";
import About from "../../components/about/about";
import PolicySection from "../../components/PolicySection/PolicySection";
import ServiceSection from "../../components/ServiceSection/ServiceSection";
import ProjectSection from "../../components/ProjectSection/ProjectSection";
import Testimonial from "../../components/Testimonial/Testimonial";
import TeamSection from "../../components/TeamSection/TeamSection";
import BlogSection from "../../components/BlogSection/BlogSection";
import CtaSection from "../../components/CtaSection/CtaSection";
// import Footer from '../../components/footer/Footer';
import Scrollbar from "../../components/scrollbar/scrollbar";
import WhatsAppChat from "../../components/WhatsAppChat/WhatsAppChat";
import Footer2 from "../../components/footer2/Footer2";
import { API_URL } from "../../constants/basicData";
import axios from "axios";
// import Topbar from '../../components/Topbar/Topbar';

const HomePage = () => {
  // const [isLoading, setIsLoading] = useState(false);
  const [homeData, setHomeData] = useState({});

  const getHomePage = () => {
    // This function can be used to fetch data for the home page
    axios
      .get(API_URL + "/home")
      .then((response) => {
        // handle success
        console.log(response.data);
        setHomeData(response.data);
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      })
      .finally(function () {
        // always executed
      });
  };

  useEffect(() => {
    getHomePage();
  }, []);

  return (
    <Fragment>
      <div>
        <Header />
        <main className="page_content">
          <Hero />
          <FeaturesSection partners={homeData?.partners} />/
          <About />
          <PolicySection />
          <ServiceSection services={homeData?.scategories} />
          <ProjectSection projects={homeData?.portfolios} />
          <Testimonial testimonials={homeData?.testimonials} />
          <TeamSection teams={homeData?.members} />
          <BlogSection blogs={homeData?.blogs} />
          <CtaSection />
        </main>
        <Footer2 />
        <WhatsAppChat />
        <Scrollbar />
      </div>
    </Fragment>
  );
};
export default HomePage;
