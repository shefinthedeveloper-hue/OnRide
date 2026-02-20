import React from 'react';
import { FaTools, FaHeadset, FaThumbsUp, FaPhoneAlt } from 'react-icons/fa';
import './SupportSection.css';

const SupportSection = () => {
    return (
        <section className="support-section" id="wecare">
            <div className="support-container">

                {/* Left Side: Image & Hotline */}
                <div className="support-image-wrapper">
                    <div className="hotline-box">
                        <span className="hotline-label">Need Help?</span>
                        <a href="tel:01614684800" className="hotline-number">
                            <FaPhoneAlt className="phone-icon" /> 0161 468 4800
                        </a>
                    </div>
                    <img
                        src="https://i.ibb.co/YT1BB8JS/screencapture-avoncycles-2026-02-15-10-32-57-Copy-2-Copy-removebg-preview.png"
                        alt="OnRide Bike Support"
                        className="support-bike-img"
                    />
                </div>

                {/* Right Side: Content Cards */}
                <div className="support-content">
                    <h2 className="support-title">We Care</h2>
                    <p className="support-subtitle">Your Cycling Satisfaction is Our Priority: We Care About Your Experience</p>

                    <div className="support-cards">
                        <div className="support-card">
                            <div className="card-icon-box">
                                <FaTools className="card-icon" />
                            </div>
                            <div className="card-text">
                                <h4 className="card-heading">ASSEMBLE YOUR BIKE WITH TOOLKIT</h4>
                                <p className="card-desc">AVAILABLE FOR ALL PRODUCTS.</p>
                                <a href="#video" className="card-link">CLICK HERE TO WATCH VIDEO</a>
                            </div>
                        </div>

                        <div className="support-card">
                            <div className="card-icon-box">
                                <FaHeadset className="card-icon" />
                            </div>
                            <div className="card-text">
                                <h4 className="card-heading">NEED ASSEMBLY ASSISTANCE?</h4>
                                <p className="card-desc highlight-text">CALL US AT +91-76960 89989</p>
                            </div>
                        </div>

                        <div className="support-card">
                            <div className="card-icon-box">
                                <FaThumbsUp className="card-icon" />
                            </div>
                            <div className="card-text">
                                <h4 className="card-heading">ONE OF THE MOST TRUSTED BRAND</h4>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default SupportSection;
