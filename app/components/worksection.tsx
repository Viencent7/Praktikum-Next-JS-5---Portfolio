'use client'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Badge from 'react-bootstrap/Badge';
import { Container, Row, Col } from 'react-bootstrap';

function WorkSection() {
    const works = [
        {
            image: "/images/image-44.jpg",
            title: "Cirqulate",
            description: "Loren Inpsum dolores mites loren ipsum.",
            link: "#"
        },
        {
            image: "/images/image-45.jpg",
            title: "Flutter App",
            description: "Loren Inpsum dolores mites loren ipsum.",
            link: "#"
        },
        {
            image: "/images/image-46.jpg",
            title: "HTML Website",
            description: "Loren Inpsum dolores mites loren ipsum.",
            link: "#"
        }
    ];

    return (
        <section id="work" className="py-5">
            <Container>
                <Row className='mb-5'>
                    <Col md={12} className="text-center">
                        <Badge bg="primary" className="px-3 py-2 mb-3 rounded-pill">Our Portfolio</Badge>
                        <h2 className="display-4 fw-bold mb-3">Featured Projects</h2>
                        <p className="lead text-muted">
                            Loren ipsum dolo res mites 
                        </p>
                    </Col>
                </Row>
                <Row className="g-4">
                    {works.map((work, index) => (
                        <Col md={4} key={index} className="mb-4">
                            <Card className="h-100 work-card border-0 shadow-lg overflow-hidden">
                                <div className="work-image-wrapper position-relative overflow-hidden">
                                    <Card.Img 
                                        variant="top" 
                                        src={work.image}
                                        className="work-image"
                                        style={{ 
                                            height: '250px', 
                                            objectFit: 'cover',
                                            transition: 'transform 0.5s ease'
                                        }}
                                    />
                                    <div className="work-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center">
                                        <Button 
                                            variant="light" 
                                            className="rounded-pill px-4"
                                            href={work.link}
                                        >
                                            View Project <i className="bi bi-arrow-right ms-2"></i>
                                        </Button>
                                    </div>
                                </div>
                                <Card.Body className="p-4">
                                    <Card.Title as="h4" className="fw-bold mb-3">
                                        {work.title}
                                    </Card.Title>
                                    <Card.Text className="text-muted mb-3">
                                        {work.description}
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

export default WorkSection;