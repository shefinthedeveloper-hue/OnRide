import React from 'react';
import { FaMountain, FaBicycle, FaCheckCircle } from 'react-icons/fa';
import './BuyingGuide.css';

const BuyingGuide = () => {
    return (
        <section className="buying-guide" id="community">
            <div className="guide-overlay"></div>

            <div className="guide-container">
                <div className="guide-header">
                    <h2 className="guide-title">
                        FIND THE RIGHT <br />
                        <span className="highlight">MOUNTAIN TERRAIN</span> CYCLE FOR YOU
                    </h2>
                    <p className="guide-subtitle">
                        Not sure which bike fits your style? Follow our simple 3-step guide to find your perfect match.
                    </p>
                    <button className="guide-btn">START BUYING GUIDE</button>
                </div>

                <div className="guide-steps">
                    <div className="step-card">
                        <div className="step-icon">
                            <FaMountain />
                        </div>
                        <h4 className="step-title">1. CHOOSE TERRAIN</h4>
                        <p className="step-desc">Select where you ride most often - trails, city, or mixed.</p>
                    </div>
                    <div className="step-dots"></div>
                    <div className="step-card">
                        <div className="step-icon">
                            <FaBicycle />
                        </div>
                        <h4 className="step-title">2. SELECT FRAME</h4>
                        <p className="step-desc">Pick the frame size and geometry that suits your height.</p>
                    </div>
                    <div className="step-dots"></div>
                    <div className="step-card">
                        <div className="step-icon">
                            <FaCheckCircle />
                        </div>
                        <h4 className="step-title">3. GET MATCHED</h4>
                        <p className="step-desc">We'll recommend the perfect bike for your adventures.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BuyingGuide;
