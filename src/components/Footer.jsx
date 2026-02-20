
import React from 'react';
import { FaInstagram, FaFacebookF, FaYoutube, FaStrava, FaRegCommentDots } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer" id="about">
            <div className="footer-top">
                <h2 className="hashtag-title">#CyclingmakesyouJoy</h2>
                <div className="social-icons">
                    <a href="#insta" className="social-link insta"><FaInstagram /></a>
                    <a href="#fb" className="social-link fb"><FaFacebookF /></a>
                    <a href="#yt" className="social-link yt"><FaYoutube /></a>
                    <a href="#strava" className="social-link strava"><FaStrava /></a>
                </div>
            </div>

            <div className="footer-content">
                <div className="footer-column">
                    <h4 className="column-title">RIDER SUPPORT</h4>
                    <ul className="footer-links">
                        <li><a href="#order">Track your Order</a></li>
                        <li><a href="#wishlist">Wish List</a></li>
                        <li><a href="#return">Initiate Return</a></li>
                        <li><a href="#help">Help Centre</a></li>
                        <li><a href="#rewards">Rewards Program</a></li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h4 className="column-title">ONRIDE</h4>
                    <ul className="footer-links">
                        <li><a href="#contact">Contact Us</a></li>
                        <li><a href="#careers">Careers</a></li>
                        <li><a href="#team">Our Team</a></li>
                        <li><a href="#service">Service & Repair</a></li>
                        <li><a href="#rtr">Ready To Ride Service</a></li>
                        <li><a href="#community">Community</a></li>
                        <li><a href="#gift">Gift Cards</a></li>
                        <li><a href="#blog">Blog</a></li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h4 className="column-title">POLICIES</h4>
                    <ul className="footer-links">
                        <li><a href="#terms">Terms & Conditions</a></li>
                        <li><a href="#returns-policy">Returns Policy</a></li>
                        <li><a href="#shipping">Shipping Policy</a></li>
                        <li><a href="#privacy">Privacy Policy</a></li>
                    </ul>
                </div>

                <div className="footer-column contact-column">
                    <h4 className="column-title">CUSTOMER CARE</h4>
                    <div className="contact-info">
                        <p className="phone-number">+91 1234567890</p>
                        <p className="email">guidesupportonride@gmail.com</p>
                    </div>

                    <div className="website-sales">
                        <h5 className="sub-title">WEBSITE SALES:</h5>
                        <p>10AM - 6PM, Sunday off</p>
                    </div>

                    <div className="bike-shop">
                        <h5 className="sub-title">BIKE SHOP:</h5>
                        <p>10AM - 7:30PM, Tuesday off</p>
                        <p>#42, 1st Main, Kozhikode,</p>
                        <p>Kozhikode - 560034.</p>
                    </div>

                    <div className="registered-address">
                        <h5 className="sub-title">REGISTERED ADDRESS</h5>
                        <p>OnRide Cycling Pvt. Ltd.</p>
                        <p>568 Foot Road, iranagar,</p>
                        <p>Bangalore - 560125.</p>
                    </div>
                </div>
            </div>

            <div className="chat-trigger">
                <FaRegCommentDots />
            </div>
        </footer>
    );
};

export default Footer;
