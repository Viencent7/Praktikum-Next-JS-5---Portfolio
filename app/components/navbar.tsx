'use client'
import { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function NavbarComponent() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
        e.preventDefault();
        const element = document.querySelector(targetId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <Navbar 
            expand="lg" 
            fixed="top"
            className={`navbar-custom ${scrolled ? 'navbar-scrolled' : ''}`}
        >
            <Container>
                <Navbar.Brand href="#home" className="fw-bold fs-3 text-white">
                    Portfolio
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="navbarScroll" className="border-0">
                    <span className="navbar-toggler-icon-custom"></span>
                </Navbar.Toggle>
                <Navbar.Collapse id="navbarScroll">
                    <Nav
                        className="ms-auto align-items-center"
                        navbarScroll
                    >
                        <Nav.Link 
                            href="#home" 
                            className="text-white mx-2 nav-link-custom"
                            onClick={(e) => handleSmoothScroll(e, '#home')}
                        >
                            Home
                        </Nav.Link>
                        <Nav.Link 
                            href="#about" 
                            className="text-white mx-2 nav-link-custom"
                            onClick={(e) => handleSmoothScroll(e, '#about')}
                        >
                            About
                        </Nav.Link>
                        <Nav.Link 
                            href="#services" 
                            className="text-white mx-2 nav-link-custom"
                            onClick={(e) => handleSmoothScroll(e, '#services')}
                        >
                            Services
                        </Nav.Link>
                        <Nav.Link 
                            href="#work" 
                            className="text-white mx-2 nav-link-custom"
                            onClick={(e) => handleSmoothScroll(e, '#work')}
                        >
                            Work
                        </Nav.Link>
                        <Nav.Link 
                            href="#contact" 
                            className="text-white mx-2 nav-link-custom"
                            onClick={(e) => handleSmoothScroll(e, '#contact')}
                        >
                            Contact
                        </Nav.Link>
                        <Button 
                            variant="outline-light" 
                            className="ms-3 px-4 rounded-pill nav-btn-custom"
                            onClick={(e) => {
                                e.preventDefault();
                                const element = document.querySelector('#contact');
                                if (element) {
                                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                }
                            }}
                        >
                            Get Started
                        </Button>
                    </Nav>    
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}

export default NavbarComponent;

