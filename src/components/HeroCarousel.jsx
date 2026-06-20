import { useState } from 'react';

const HeroCarousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const slides = [
        "/img/secundaria 13/hero/01.png",
        "/img/secundaria 13/hero/02.png",
        "/img/secundaria 13/hero/03.png",
        "/img/secundaria 13/hero/image.png"
    ];

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
    };

    return (
        <header className="header hero-header">
            <div className="hero-carousel-container relative">
                {slides.map((src, index) => (
                    <img 
                        key={index}
                        src={src} 
                        alt={`Banner ${index + 1}`} 
                        className={`hero-img ${index === currentIndex ? 'active' : ''}`}
                    />
                ))}
                
                {/* Controles Visibles */}
                <button className="carousel-btn prev" aria-label="Anterior" onClick={prevSlide}>&#10094;</button>
                <button className="carousel-btn next" aria-label="Siguiente" onClick={nextSlide}>&#10095;</button>
            </div>
        </header>
    );
};

export default HeroCarousel;
