"use client";
import React from "react";
import Image from "next/image";

// Components
import Navbar from "./components/navbar";
import HeroSection from "./components/herosection";
import WorkSection from "./components/worksection";
import ServiceSection from "./components/servicesection";
import ContactSection from "./components/contactsection";
// Bootstrap
import { Container, Badge } from "react-bootstrap";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Footer from "./components/footer";
 
export default function Home() {
  return (
    <div id="home">
      <Navbar />
      <main>
        <HeroSection />
        
        {/* About Section */}
        <section id="about" className="py-5 my-5">
          <Container>
            <Row className="align-items-center g-4">
              <Col md={6} className="order-2 order-md-1">
                <Badge bg="info" className="px-3 py-2 mb-3 rounded-pill">About</Badge>
                <h2 className="display-4 fw-bold mb-4">What I Do?</h2>
                <p className="lead mb-3">
                  Loren Ip sum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
                   quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum 
                   dolore eu fugiat nulla pariatur. 
                   Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.  
                </p>
                <p className="text-muted mb-4">
Loren Ip sum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
                   quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum 
                   dolore eu fugiat nulla pariatur. 
                   Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.  
                </p>
                <div className="d-flex gap-3 flex-wrap">
                  <Button variant="primary" size="lg" className="rounded-pill px-4">
                    Learn More
                  </Button>
                </div>
                <Row className="mt-5 g-4">
                  <Col xs={4}>
                  </Col>
                </Row>
              </Col>
              <Col md={6} className="order-1 order-md-2">
                <div className="about-image-wrapper position-relative">
                  <div className="position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-10 rounded-4" 
                       style={{ transform: 'translate(20px, 20px)', zIndex: 0 }}></div>
                  <div className="position-relative" style={{ zIndex: 1 }}>
                    <Image 
                      src="/images/about.jpg" 
                      alt="About Us" 
                      width={600}
                      height={600}
                      className="img-fluid rounded-4 shadow-lg"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        {/* Work Section */}
        <section className="bg-light">
          <WorkSection />
        </section>

        {/* Service Section */}
        <ServiceSection />
        
        {/* Contact Section */}
        <ContactSection />
        
        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
}