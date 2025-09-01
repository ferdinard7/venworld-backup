import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import './Topbar.css'; 
import icon2 from '../../images/icons/icon_calling.svg'
import icon1 from '../../images/icons/icon_mail_2.svg'


const Topbar = () => {
  return (
    <div className="topbar">
      <Container>
        <Row className="align-items-center">
          {/* Left side */}
          <Col md={6} sm={12} className="topbar-left">
            {/* <div className="iconbox_icon" >
                        <img src={icon2} alt="Call Icon"  id='reduce-f'/>
                      </div> */}
            <span className="me-3"><img src={icon2} alt="Call Icon"  id='reduce-font'/>  +962 7887 8320</span>
            <span><img src={icon1} alt="Mail Icon"  id='reduce-font'/>support@venworldglobal.org</span>
          </Col>

          {/* Right side */}
          <Col md={6} sm={12} className="topbar-right text-md-end text-start mt-sm-4 mt-md-0">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="mx-3 social-icon "><FaFacebookF /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="mx-3 social-icon"><FaTwitter /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="mx-3 social-icon"><FaInstagram /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="mx-3 social-icon"><FaLinkedinIn /></a>
            <a href="/login" className="btn btn-sm btn-outline-primary ms-3">Login</a>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Topbar;