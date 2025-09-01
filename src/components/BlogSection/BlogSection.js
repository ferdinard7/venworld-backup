import React from "react";
// import blogs from '../../api/blogs'
import { Link } from "react-router-dom";
import Bg from "../../images/shapes/bg_pattern_1.svg";
import icon1 from "../../images/icons/icon_calendar.svg";
import { WEB_URL } from "../../constants/basicData";

const BlogSection = ({ blogs }) => {
  // {"id": 46,
  // "language_id": 169,
  // "bcategory_id": 31,
  // "title": "Winning Philosophy For The Business",
  // "slug": "Winning-Philosophy-For-The-Business",
  // "main_image": "1576945846.jpg",
  // "content": "<p class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt; line-height: 28px; background-image: initial; background-position: initial; background-size: initial; bn fleet and network with an extensive network of subcontractors and partners who work unde</span></p>",
  // "sidebar": 1,
  // "meta_keywords": "business,corporate,agency",
  // "meta_description": null,
  // "serial_number": 6,
  // "created_at": "2019-12-21T22:31:19.000000Z",
  // "updated_at": "2020-02-13T01:25:41.000000Z"}

  const ClickHandler = () => {
    window.scrollTo(10, 0);
  };

  return (
    <section
      className="blog_section section_space bg-light"
      style={{ backgroundImage: `url(${Bg})` }}
    >
      <div className="container">
        <div className="heading_block text-center">
          <div className="heading_focus_text">
            <span className="badge bg-secondary text-white">News</span>
            Updates
          </div>
          <h2 className="heading_text mb-0">Latest Articles Posts</h2>
        </div>

        <div className="row">
          {blogs?.slice(0, 3).map((blog, Bitem) => (
            <div className="col-lg-4" key={Bitem}>
              <div className="blog_post_block">
                <div className="blog_post_image">
                  <Link
                    onClick={ClickHandler}
                    to={`/news-single/${blog.slug}`}
                    className="image_wrap"
                  >
                    <img
                      src={`${WEB_URL}/assets/front/img/blogs/${blog.main_image}`}
                      alt=""
                    />
                  </Link>
                </div>
                <div className="blog_post_content">
                  <div className="post_meta_wrap">
                    <ul className="category_btns_group unordered_list">
                      <li>
                        <Link
                          onClick={ClickHandler}
                          to={`/news-single/${blog.slug}`}
                        >
                          {blog.meta_keywords}
                        </Link>
                      </li>
                    </ul>
                    <ul className="post_meta unordered_list">
                      <li>
                        <Link
                          onClick={ClickHandler}
                          to={`/news-single/${blog.slug}`}
                        >
                          <img src={icon1} alt="Icon Calendar" />{" "}
                          {blog.create_at}
                        </Link>
                      </li>
                      {/* <li>
                        <Link
                          onClick={ClickHandler}
                          to={`/news-single/${blog.slug}`}
                        >
                          <i className="fa-regular fa-comment-lines"></i>{" "}
                          {blog.comment}
                        </Link>
                      </li> */}
                    </ul>
                  </div>
                  <h3 className="blog_post_title">
                    <Link
                      onClick={ClickHandler}
                      to={`/news-single/${blog.slug}`}
                    >
                      {blog.title}
                    </Link>
                  </h3>
                  <Link
                    onClick={ClickHandler}
                    to={`/news-single/${blog.slug}`}
                    className="btn_unfill"
                  >
                    <span className="btn_icon">
                      <i className="fa-solid fa-arrow-up-right"></i>
                    </span>
                    <span className="btn_label">Read More</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}

          <div className="container">
            <div className="btns_group pb-0">
              <Link className="btn btn-outline-light" to="/news">
                <span className="btn_label" data-text="Our Blog Post">
                  All Our Blogs
                </span>
                <span className="btn_icon">
                  <i className="fa-solid fa-arrow-up-right"></i>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
