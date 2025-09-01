import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Accordion } from "react-bootstrap";
import axios from "axios";

import BlogSidebar from "../BlogSidebar";
import { API_URL } from "../../constants/basicData";

const FaqList = (props) => {
  const [faqs, setFaqs] = useState([]);
  const ClickHandler = () => {
    window.scrollTo(10, 0);
  };

  const GetFaqs = () => {
    // Make a request for the faqs
    axios
      .get(`${API_URL}/faq`)
      .then(function (response) {
        // handle success
        console.log(response.data);
        setFaqs(response.data.faqs);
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
    GetFaqs();
  }, []);

  return (
    <section className="bg-light">
      <div className="container">
        <div className="m-3 pb-0">
          {/*  */}
          <div className="row">
            <div className="col-lg-8">
              {/* faqlist */}
              <Accordion defaultActiveKey="0">
                {faqs.map((faq) => (
                  <Accordion.Item
                    className="blog_post_block p-1"
                    eventKey={faq.id}
                    key={faq.id}
                  >
                    <Accordion.Header>{faq.question}</Accordion.Header>
                    <Accordion.Body>{faq.answer}</Accordion.Body>
                  </Accordion.Item>
                ))}
              </Accordion>
              {/*end faqlist */}

              {/* paggination */}
              {/* <div className="pagination_wrap pb-0">
                <ul className="pagination_nav unordered_list justify-content-center">
                  <li>
                    <Link onClick={ClickHandler} to={"/news"}>
                      <i className="fa-solid fa-angles-left"></i>
                    </Link>
                  </li>

                  <li>
                    <Link onClick={ClickHandler} to={"/news"}>
                      ...
                    </Link>
                  </li>

                  <li>
                    <Link onClick={ClickHandler} to={"/news"}>
                      <i className="fa-solid fa-angles-right"></i>
                    </Link>
                  </li>
                </ul>
              </div> */}
              {/*end paggination */}
            </div>
            {/* <BlogSidebar /> */}
          </div>
          {/*  */}
        </div>
      </div>
    </section>
  );
};

export default FaqList;
