"use client"
import Carousel from 'react-bootstrap/Carousel';
import Button from 'react-bootstrap/Button';
import { Container } from 'react-bootstrap';

interface Slide {
    title: string;
    subtitle: string;
    imageUrl: string;
    buttonText?: string;
    buttonLink?: string;
}

const HeroSection = () => {
    const slides: Slide[] = [
        {
            title: "Chris's Portfolio",
            subtitle: "53524093",
            imageUrl: "/images/herosection3.jpg",
            buttonText: "Explore Portfolios",
            buttonLink: "#work"
        },
        {
            title: "What Projects do I do?",
            subtitle: "Loren Ip sum dolor sit amet, consectetur adipiscing elit.   Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.   Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
            imageUrl: "/images/herosection1.webp",
            buttonText: "Our Services",
            buttonLink: "#services"
        },
        {
            title: "Contact Us",
            subtitle: "Loren ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
            imageUrl: "/images/herosection2.jpg",
            buttonText: "Contact Us",
            buttonLink: "#contact"
        },
    ]

    return (
        <Carousel fade interval={5000} controls indicators pause="hover" className="hero-carousel">
            {slides.map((slide, index) => (
                <Carousel.Item key={index}>
                    <div 
                        className="hero-slide"
                        style={{
                            backgroundImage:`url(${slide.imageUrl})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            height: "100vh",
                            minHeight: "600px",
                            position: "relative"
                        }}>
                        {/* Overlay for better text readability */}
                        <div className="hero-overlay"></div>
                        
                        {/* Content */}
                        <Container className="h-100 d-flex align-items-center">
                            <Carousel.Caption className="position-static text-start text-md-center mb-5 mb-md-0">
                                <div className="hero-content animate-fade-in">
                                    <h1 className="display-2 display-md-3 display-lg-4 fw-bold mb-4 text-white hero-title">
                                        {slide.title}
                                    </h1>
                                    <p className="lead fs-4 mb-4 text-white-50 hero-subtitle">
                                        {slide.subtitle}
                                    </p>
                                    {slide.buttonText && (
                                        <div className="d-flex gap-3 justify-content-start justify-content-md-center flex-wrap">
                                            <Button 
                                                href={slide.buttonLink}
                                                variant="primary" 
                                                size="lg"
                                                className="px-5 py-3 rounded-pill shadow-lg hero-btn"
                                            >
                                                {slide.buttonText}
                                            </Button>
                                            <Button 
                                                variant="outline-light" 
                                                size="lg"
                                                className="px-5 py-3 rounded-pill hero-btn"
                                            >
                                                Learn More
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </Carousel.Caption>
                        </Container>
                    </div>
                </Carousel.Item>
            ))}
        </Carousel>
    )
}

export default HeroSection;