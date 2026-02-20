import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-background">
                <img
                    src="https://i.ibb.co/F46jdc93/homepage-banner.jpg"
                    alt="Cyclist riding in urban environment"
                    className="hero-image"
                    onError={(e) => {
                        // Fallback color if image fails
                        e.target.style.display = 'none';
                    }}
                />
                <div className="overlay"></div>
            </div>

            {/* Content removed as the background image contains the text */}
        </section>
    );
};

export default Hero;
