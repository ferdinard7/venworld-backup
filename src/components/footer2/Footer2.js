import React from 'react'
import { Link } from 'react-router-dom'
// import Bg from '../../images/shapes/bg_pattern_3.svg'
import icon1 from '../../images/icons/icon_mail.svg'
import icon2 from '../../images/icons/icon_calling.svg'
import icon3 from '../../images/icons/icon_map_mark.svg'
import icon4 from '../../images/icons/icon_mail_2.svg'
import { Container, Row, Col } from 'react-bootstrap';
import logo from '../../images/ven-logo.png'
// import venworld from '../../images/venworld-logo.jpg'
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
// import Services from '../../api/service'
import './Footer2.css';



const ClickHandler = () => {
    window.scrollTo(10, 0);
}

const SubmitHandler = (e) => {
    e.preventDefault()
}


const Footer2 = (props) => {
  return (
 <footer className="site-footer">
      <div className="container">
        {/* Top Contact Blocks */}
        <div className="diract_contact_links text-white mb-5" >
          <div className="iconbox_block layout_icon_left">
            <div className="iconbox_icon" id='reduce-f'>
              <img src={icon1} alt="Mail Icon" />
            </div>
            <div className="iconbox_content">
              <h3 className="iconbox_title" id='reduce'>Write to us</h3>
              <p className="mb-0" id='reduce-p'>Venworld@gmail.com</p>
            </div>
          </div>

          <div className="iconbox_block layout_icon_left">
            <div className="iconbox_icon" id='reduce-f' >
              <img src={icon2} alt="Call Icon" />
            </div>
            <div className="iconbox_content">
              <h3 className="iconbox_title" id='reduce'>Call Us (USA)</h3>
              <p className="mb-0" id='reduce-p'>+(1) 1230 452 8597</p>
            </div>
          </div>

          <div className="iconbox_block layout_icon_left">
            <div className="iconbox_icon" id='reduce-f'>
              <img src={icon3} alt="Location Icon" />
            </div>
            <div className="iconbox_content">
              <h3 className="iconbox_title" id='reduce'>Our Office</h3>
              <p className="mb-0" id='reduce-p'>Waterloo, Park, Australia</p>
            </div>
          </div>
        </div>

        {/* Newsletter and Social Links */}
        {/*  */}
      </div>

      {/* Company Footer Grid */}
      <Container className="footer-company-grid">
        <Row>
          {/* Company About */}
          <Col md={3} sm={6}>
          <div className='d-flex align-items-center  mb-3 footer-venworld'>
                                                  {/* <img src={venworld} className='w-25' alt="venworld-logo-image" /> */}
                                                  <img src={logo} className='footer-venworld' alt="Site Logo – Techco – IT Solutions & Technology, Business Consulting, Software Company Site Template" />
                                          
                                              </div>
            {/* <h5>Venworld<img src={venworld} className='footer-image' alt="venworld-logo-image" /></h5> */}
            <p>We deliver cloud-native, AI-driven, and custom software solutions across industries globally.</p>
            <div className="footer-social">
              <a href="/"><FaFacebookF /></a>
              <a href="/"><FaTwitter /></a>
              <a href="/"><FaInstagram /></a>
              <a href="/"><FaLinkedinIn /></a>
            </div>
          </Col>

          {/* Newsletter Links */}
        <Col lg={3} md={6} sm={6}>
              <div className="footer_widget pe-md-3">
                <h6 className="foo">Newsletter</h6>
                <p>Sign up to Venworld weekly newsletter to get the latest updates.</p>
                <form className="footer_newslatter" onSubmit={SubmitHandler}>
                  <label htmlFor="footer_mail_input">
                    <img src={icon4} alt="Mail Icon" />
                  </label>
                  <input
                    id="footer_mail_input"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                  />
                  {/* <button type="submit" className="newsletter-submit-btn">
                    <i className="fa-solid fa-paper-plane"></i>
                  </button> */}
                </form>
                <ul className="social_links_block unordered_list">
                   <button type="submit" className="newsletter-submit-btn">
                    {/* <i className="fa-solid fa-paper-plane"></i> */}
                     submit
                  </button>
                  {/* <li><Link onClick={ClickHandler} to="/">Submit</Link></li> */}
                  {/* <li><Link onClick={ClickHandler} to="/">Twitter</Link></li>
                  <li><Link onClick={ClickHandler} to="/">LinkedIn</Link></li> */}
                </ul>
              </div>
            </Col>

          {/* Quick Links */}
          <Col md={3} sm={6}>
            <h6>Useful Links</h6>
            <ul className="footer-links">
              <li><a href="/portfolio">Portfolio</a></li>
              <li><a href="/news">Blog</a></li>
              <li><a href="/">Careers</a></li>
               <li><a href="/service">Careers</a></li>
            </ul>
          </Col>

        
            
       

          {/* Contact Info */}
          <Col md={3} sm={6}>
            <h6>Working Hours</h6>
            <ul className="footer-contact">
              <li>Monday	9 AM–5 PM</li>
              <li>Tuesdays	9 AM–5 PM</li>
              <li>Wednesday	9 AM–5 PM</li>
              <li>Thursday	9 AM–5 PM</li>
              <li>Friday	9 AM–5 PM</li>
              <li> Saturday  Online</li>
              <li>Sunday Closed</li>
            </ul>
          </Col>
        </Row>

        <hr />

        <Row>
          <Col className="text-center">
            <p>&copy; 2025 Venworld. All Rights Reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer2;