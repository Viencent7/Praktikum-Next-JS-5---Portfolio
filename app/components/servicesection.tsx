"use client";
import { Container, Row, Col, Image, Card, Badge } from 'react-bootstrap';

function ServiceSection() {
    const services = [
        {
            icon: "/images/about-icon1.png",
            title: "Web Dev",
            description: "Loremn IPsum dolo res mites loren.",
        },
        {
            icon: "/images/about-icon2.png",
            title: "UI/UX Design",
            description: "Lorne ipsum dolo res mites ,oren ipsum dolo res",
        },
        {
            icon: "/images/about-icon3.png",
            title: "Digital Marketing",
            description: "Loren Ipsum dolo res misste loren ipsum."
        }
    ];

    return (
        <section id="services" className="py-5 my-5">
            <Container>
                <Row className="mb-5">
                    <Col md={12} className="text-center">
                        <Badge bg="primary" className="px-3 py-2 mb-3 rounded-pill">Our Services</Badge>
                        <h2 className="display-4 fw-bold mb-3">What We Offer</h2>
                        <p className="lead text-muted">
                            Loren Ipsium dolo red mites Loren Ipsium dolo red mites Loren Ipsium dolo red mites     
                        </p>
                    </Col>
                </Row>
                <Row className="g-4">
                    {services.map((service, index) => (
                        <Col md={4} key={index} className="mb-4">
                            <Card 
                                className="h-100 service-card shadow-sm border-0 text-center p-4 position-relative"
                                style={{ transition: 'all 0.3s ease' }}
                            >
                                <div className="service-icon-wrapper mb-4">
                                    <div className="service-icon-bg mx-auto d-flex align-items-center justify-content-center">
                                        <Image 
                                            src={service.icon} 
                                            alt={service.title} 
                                            className="service-icon"
                                            style={{ width: '80px', height: '80px', objectFit: 'contain' }}
                                        />
                                    </div>
                                    {(
                                        <Badge 
                                            className="position-absolute top-0 end-0 rounded-pill"
                                            style={{ transform: 'translate(10px, -10px)' }}
                                        >
                                        </Badge>
                                    )}
                                </div>
                                <Card.Body className="p-0">
                                    <Card.Title as="h3" className="fw-bold mb-3 fs-4">
                                        {service.title}
                                    </Card.Title>
                                    <Card.Text className="text-muted">
                                        {service.description}
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    )
}

export default ServiceSection;