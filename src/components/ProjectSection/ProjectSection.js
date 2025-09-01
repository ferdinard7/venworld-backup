import React from "react";
import { Link } from "react-router-dom";
import { Pagination, A11y } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { WEB_URL } from "../../constants/basicData";

const ProjectSection = ({ projects }) => {
  // "id": 39,
  // "language_id": 169,
  // "title": "Car Service & Car Repair HTML",
  // "slug": "Car-Service-&-Car-Repair-HTML",
  // "start_date": "12/01/2019",
  // "submission_date": "12/20/2019",
  // "client_name": "Michael Doe",
  // "tags": "car,service",
  // "featured_image": "1593840092.jpg",
  // "service_id": 132,
  // "content": "<p class=\"MsoNormal\" styl clean code</span><br><span style=\"font-size: 13.5pt; line-height: 36px; font-family: Helvetica, sans-serif;\">Great Support 24/7</span></div>",
  // "status": "Completed",
  // "feature": 1,
  // "serial_number": 1,
  // "meta_keywords": null,
  // "meta_description": null,
  // "created_at": "2019-12-22T02:17:15.000000Z",
  // "updated_at": "2021-04-01T07:46:27.000000Z",
  // "website_link": "http://example.com/"

  const ClickHandler = () => {
    window.scrollTo(10, 0);
  };

  return (
    <section className="portfolio_section xb-hidden section_space pb-0">
      <div className="container">
        <div className="heading_block">
          <div className="row align-items-end">
            <div className="col-lg-7">
              <div className="heading_focus_text">
                <span className="badge bg-secondary text-white">Crafting</span>
                Success With 😍 Project
              </div>
              <h2 className="heading_text">Our Recent Best Works</h2>
              <p className="heading_description mb-0">
                Our recent projects highlight our expertise in delivering
                tailored solutions that meet the unique needs and objectives of
                our clients,custom software.
              </p>
            </div>
            <div className="col-lg-5 d-none d-lg-flex justify-content-end">
              <Link
                onClick={ClickHandler}
                to={"/portfolio"}
                className="btn btn-primary"
              >
                <span className="btn_label" data-text="All Works">
                  All Works
                </span>
                <span className="btn_icon">
                  <i className="fa-solid fa-arrow-up-right"></i>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="portfolio_carousel">
        <Swiper
          // install Swiper modules
          modules={[Pagination, A11y]}
          slidesPerView={1}
          loop={true}
          spaceBetween={30}
          allowTouchMove={true}
          centeredSlides={true}
          pagination={{ clickable: true }}
          speed={400}
          parallax={true}
          breakpoints={{
            1025: {
              slidesPerView: 2,
            },
          }}
        >
          {projects?.slice(0, 5).map((project, prj) => (
            <SwiperSlide key={prj}>
              <div className="portfolio_block">
                <div className="portfolio_image">
                  <Link
                    onClick={ClickHandler}
                    className="portfolio_image_wrap bg-light"
                    to={`/portfolio_details/${project.slug}`}
                  >
                    <img
                      src={`${WEB_URL}/assets/front/img/portfolios/featured/${project.featured_image}`}
                      alt={project.title}
                    />
                  </Link>
                </div>
                <div className="portfolio_content">
                  <h3 className="portfolio_title">
                    <Link
                      onClick={ClickHandler}
                      to={`/portfolio_details/${project.slug}`}
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <ul className="category_list unordered_list">
                    <li>
                      <Link
                        onClick={ClickHandler}
                        to={`/portfolio_details/${project.slug}`}
                      >
                        {project.tags}
                      </Link>
                    </li>
                  </ul>
                  <Link
                    onClick={ClickHandler}
                    className="btn btn-outline-light"
                    to={`/portfolio_details/${project.slug}`}
                  >
                    <span className="btn_label" data-text="Explore">
                      Explore
                    </span>
                    <span className="btn_icon">
                      <i className="fa-solid fa-arrow-up-right"></i>
                    </span>
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="container text-center d-block d-lg-none">
        <div className="btns_group pb-0">
          <Link
            onClick={ClickHandler}
            className="btn btn-primary"
            to="/pricing"
          >
            <span className="btn_label" data-text="All Works">
              All Works
            </span>
            <span className="btn_icon">
              <i className="fa-solid fa-arrow-up-right"></i>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
