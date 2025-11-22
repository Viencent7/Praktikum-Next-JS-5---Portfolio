"use client"
import { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Badge, Alert } from 'react-bootstrap';

function ContactSection() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [showAlert, setShowAlert] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 5000);
    
        setFormData({
            name: '',
            email: '',
            subject: '',
            message: ''
        });
    };

    return (
        <section id="contact" className="py-5 bg-light">
            <Container>
                <Row className='mb-5'>
                    <Col md={12} className="text-center mb-5">
                        <h2 className="display-4 fw-bold mb-3">Contact Us</h2>
                    </Col>
                </Row>
                <Row className="justify-content-center">
                    <Col md={10} lg={8}>
                        {showAlert && (
                            <Alert variant="success" className="mb-4" onClose={() => setShowAlert(false)} dismissible>
                                <Alert.Heading>Message Sent!</Alert.Heading>
                                <p>Thank you for your message. We'll get back to you soon!</p>
                            </Alert>
                        )}
                        <Card className="border-0 shadow-lg">
                            <Card.Body className="p-4 p-md-5">
                                <Form className="mt-3" onSubmit={handleSubmit}>
                                    <Row>
                                        <Col md={6}>
                                            <Form.Group className="mb-4" controlId="formName">
                                                <Form.Label className="fw-semibold">Full Name</Form.Label>
                                                <Form.Control 
                                                    type="text" 
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    placeholder="Enter your name" 
                                                    required
                                                    size="lg"
                                                    className="rounded-pill border-2"
                                                />
                                            </Form.Group>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group className="mb-4" controlId="formEmail">
                                                <Form.Label className="fw-semibold">Email Address</Form.Label>
                                                <Form.Control 
                                                    type="email" 
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    placeholder="Enter your email" 
                                                    required
                                                    size="lg"
                                                    className="rounded-pill border-2"
                                                />
                                            </Form.Group>
                                        </Col>
                                    </Row>
                                    <Form.Group className="mb-4" controlId="formSubject">
                                        <Form.Label className="fw-semibold">Subject</Form.Label>
                                        <Form.Control 
                                            type="text" 
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            placeholder="What's this about?" 
                                            required
                                            size="lg"
                                            className="rounded-pill border-2"
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-4" controlId="formMessage">
                                        <Form.Label className="fw-semibold">Message</Form.Label>
                                        <Form.Control 
                                            as="textarea" 
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows={6} 
                                            placeholder="Tell about what you want to say..." 
                                            required
                                            className="border-2"
                                            style={{ borderRadius: '15px' }}
                                        />
                                    </Form.Group>
                                    <div className="text-center">
                                        <Button 
                                            variant="primary" 
                                            type="submit"
                                            size="lg"
                                            className="px-5 py-3 rounded-pill shadow"
                                        >
                                            <i className="bi bi-send me-2"></i>
                                            Send Message
                                        </Button>
                                    </div>
                                </Form> 
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </section>
    )
}

export default ContactSection;