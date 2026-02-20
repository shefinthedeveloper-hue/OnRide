import React, { useState } from 'react';
import { FaChevronLeft, FaChevronRight, FaArrowRight } from 'react-icons/fa';
import './ProductShowcase.css';

const products = [
    {
        id: 1,
        name: 'FUGITIVE',
        image: 'https://i.ibb.co/MkFfs0SC/fugitive.png',
        price: '₹ 15,999',
        category: 'MTB',
        description: 'Dominate the off-road trails with the robust Fugitive. Built for durability and performance.'
    },
    {
        id: 2,
        name: 'GRIFFIN',
        image: 'https://i.ibb.co/jPsBjsSg/griffin.png',
        price: '₹ 18,499',
        category: 'Hybrid',
        description: 'The perfect blend of speed and comfort. Griffin is designed for the urban explorer.'
    },
    {
        id: 3,
        name: 'BEAST',
        image: 'https://i.ibb.co/zT3xgyQd/beast.png',
        price: '₹ 21,999',
        category: 'Performance',
        description: 'Unleash power with the Beast. High-performance specs for the serious rider.'
    },
    {
        id: 4,
        name: 'AGGRESSO',
        image: 'https://i.ibb.co/jPQ0tVDJ/aggresso.png',
        price: '₹ 24,999',
        category: 'E-Bike',
        description: 'Experience electric aggression. Speed, range, and style combined in one package.'
    }
];

const ProductShowcase = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === products.length - 1 ? 0 : prevIndex + 1
        );
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? products.length - 1 : prevIndex - 1
        );
    };

    return (
        <section className="product-showcase" id="bikes">
            <div className="section-header">
                <h2 className="section-title">FIND YOUR TRAIL</h2>
                <div className="title-underline"></div>
            </div>

            <div className="carousel-container">
                <button className="nav-btn prev" onClick={prevSlide} aria-label="Previous Slide">
                    <FaChevronLeft />
                </button>

                <div className="product-display">
                    <div className="product-image-container">
                        <img
                            src={products[currentIndex].image}
                            alt={products[currentIndex].name}
                            className="product-image fade-in"
                            key={products[currentIndex].image} // Force re-render for animation
                        />
                    </div>

                    <div className="product-details fade-in" key={products[currentIndex].id}>
                        <span className="product-category">{products[currentIndex].category}</span>
                        <h3 className="product-name">{products[currentIndex].name}</h3>
                        <p className="product-description">{products[currentIndex].description}</p>
                        <div className="product-price">{products[currentIndex].price}</div>
                        <div className="product-actions">
                            <button className="buy-btn">Buy Now</button>
                            <button className="add-cart-btn">Add to Cart</button>
                        </div>
                    </div>
                </div>

                <button className="nav-btn next" onClick={nextSlide} aria-label="Next Slide">
                    <FaChevronRight />
                </button>
            </div>

            <div className="view-all-container">
                <button className="view-all-btn">
                    View All Products <FaArrowRight className="btn-icon" />
                </button>
            </div>
        </section>
    );
};

export default ProductShowcase;
