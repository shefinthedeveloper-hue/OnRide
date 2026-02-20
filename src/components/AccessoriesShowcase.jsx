import React, { useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './AccessoriesShowcase.css';

const bestSelling = [
    {
        id: 1,
        name: 'MAGICSHINE EVO 1700 FRONT LIGHT',
        image: 'https://i.ibb.co/XvJcrwv/Whats-App-Image-2026-02-15-at-1-48-07-PM-1.jpg',
        category: '(BLACK)',
        price: '₹ 8,499'
    },
    {
        id: 2,
        name: 'SHIMANO PD-M520 DEORE CLIPLESS PEDALS',
        image: 'https://i.ibb.co/GvvFc4hF/Whats-App-Image-2026-02-15-at-1-48-07-PM-2.jpg',
        category: '(BLACK)',
        price: '₹ 3,299'
    },
    {
        id: 3,
        name: 'VITTORIA ZAFFIRO PRO V G2.0 700C FOLDING TIRE',
        image: 'https://i.ibb.co/Fb90hNWP/Whats-App-Image-2026-02-15-at-1-48-07-PM-3.jpg',
        category: '(PARA/BLACK)',
        price: '₹ 2,199'
    },
    {
        id: 4,
        name: 'MAXXIS OVERDRIVE EXCEL 700C WIRED TIRE',
        image: 'https://i.ibb.co/qFyjJN2d/Whats-App-Image-2026-02-15-at-1-48-07-PM-4.jpg',
        category: '(BLACK)',
        price: '₹ 1,899'
    },
    {
        id: 5,
        name: 'SHIMANO ACERA M3020 8 SPEED REAR DERAILLEUR',
        image: 'https://i.ibb.co/Kpd7XL0t/Whats-App-Image-2026-02-15-at-1-48-07-PM-5.jpg',
        category: '(BLACK)',
        price: '₹ 2,499'
    }
];

const newArrivals = [
    {
        id: 6,
        name: 'PROLOGO DIMENSION R2 CPC TIROX RAIL SADDLE',
        image: 'https://i.ibb.co/Ldmqqf2X/Whats-App-Image-2026-02-15-at-1-48-07-PM-6.jpg',
        category: '(ANTHRACITE)',
        price: '₹ 12,999'
    },
    {
        id: 7,
        name: 'PROLOGO DIMENSION EVA SADDLE',
        image: 'https://i.ibb.co/93wnTd3L/Whats-App-Image-2026-02-15-at-1-48-07-PM-7.jpg',
        category: '(BLACK)',
        price: '₹ 11,499'
    },
    {
        id: 8,
        name: 'PROLOGO DIMENSION R2 NDR NACK RAIL SADDLE',
        image: 'https://i.ibb.co/qMJcB4PZ/Whats-App-Image-2026-02-15-at-1-48-07-PM-9.jpg',
        category: '(BLACK)',
        price: '₹ 15,999'
    },
    {
        id: 9,
        name: 'PROLOGO PROXIM W650 RE STEEL SADDLE',
        image: 'https://i.ibb.co/d0tPmgKC/Whats-App-Image-2026-02-15-at-1-48-07-PM-11.jpg',
        category: '(BLACK)',
        price: '₹ 7,999'
    },
    {
        id: 10,
        name: 'SHIMANO GRX FC-RX610 HOLLOWTECH II CRANKSET',
        image: 'https://i.ibb.co/XfQSMYRd/Whats-App-Image-2026-02-15-at-1-48-07-PM-13.jpg',
        category: '(BLACK)',
        price: '₹ 14,499'
    },
    {
        id: 11,
        name: 'PREMIUM BICYCLE ACCESSORY KIT',
        image: 'https://i.ibb.co/vCtN5DCP/Whats-App-Image-2026-02-15-at-1-48-07-PM.jpg',
        category: '(MULTI)',
        price: '₹ 4,999'
    }
];

const AccessoriesShowcase = () => {
    const bestSellingRef = useRef(null);
    const newArrivalsRef = useRef(null);

    const scroll = (ref, direction) => {
        if (ref.current) {
            const { current } = ref;
            const scrollAmount = direction === 'left' ? -300 : 300;
            current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    const ProductCard = ({ product }) => (
        <div className="acc-card">
            <div className="acc-image-wrapper">
                <img src={product.image} alt={product.name} className="acc-image" />
            </div>
            <div className="acc-details">
                <h4 className="acc-name">{product.name}</h4>
                <p className="acc-category">{product.category}</p>
                <p className="acc-price">{product.price}</p>
            </div>
        </div>
    );

    return (
        <section className="accessories-section" id="accessories">

            {/* Best Selling Carousel */}
            <div className="carousel-group">
                <h2 className="acc-section-title">BEST SELLING</h2>
                <div className="acc-carousel-wrapper">
                    <button className="acc-nav-btn left" onClick={() => scroll(bestSellingRef, 'left')} aria-label="Scroll Left"><FaChevronLeft /></button>
                    <div className="acc-carousel" ref={bestSellingRef}>
                        {bestSelling.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                    <button className="acc-nav-btn right" onClick={() => scroll(bestSellingRef, 'right')} aria-label="Scroll Right"><FaChevronRight /></button>
                </div>
                <div className="acc-view-all">
                    <button className="acc-view-btn">VIEW ALL</button>
                </div>
            </div>

            {/* Banner Section */}
            <div className="promo-banner">
                <img src="https://i.ibb.co/Xx7r3kzX/Whats-App-Image-2026-02-15-at-1-48-07-PM-8.jpg" alt="Special Offers Banner" className="banner-img" />
            </div>

            {/* New Arrivals Carousel */}
            <div className="carousel-group">
                <h2 className="acc-section-title">NEW ARRIVALS</h2>
                <div className="acc-carousel-wrapper">
                    <button className="acc-nav-btn left" onClick={() => scroll(newArrivalsRef, 'left')} aria-label="Scroll Left"><FaChevronLeft /></button>
                    <div className="acc-carousel" ref={newArrivalsRef}>
                        {newArrivals.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                    <button className="acc-nav-btn right" onClick={() => scroll(newArrivalsRef, 'right')} aria-label="Scroll Right"><FaChevronRight /></button>
                </div>
                <div className="acc-view-all">
                    <button className="acc-view-btn">VIEW ALL</button>
                </div>
            </div>

        </section>
    );
};

export default AccessoriesShowcase;
