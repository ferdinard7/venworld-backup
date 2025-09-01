import React, { Fragment } from "react";
import Header from "../../components/header/Header";
import PageTitle from "../../components/pagetitle/PageTitle";
import Scrollbar from "../../components/scrollbar/scrollbar";
// import Footer from "../../components/footer/Footer";
import CtaSection from "../../components/CtaSection/CtaSection";
// import BlogList from "../../components/BlogList";
import FaqList from "../../components/FaqList";
import Footer2 from "../../components/footer2/Footer2";
import WhatsAppChat from "../../components/WhatsAppChat/WhatsAppChat";


const FaqPage = (props) => {
  return (
    <Fragment>
      <Header />
      <main className="page_content about-page">
        <PageTitle
          pageTitle={"FREQUENTLY ASKED QUESTIONS"}
          //   pagesub={".."}
          pageTop={"FAQ"}
        />
        <FaqList />
      </main>
      <CtaSection />
      <Footer2 />
       <WhatsAppChat />
      <Scrollbar />
    </Fragment>
  );
};
export default FaqPage;
