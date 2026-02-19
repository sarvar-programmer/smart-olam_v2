import { Container, Row, Col, Image } from "react-bootstrap";
import { FaFacebook, FaLinkedin, FaTelegram, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Footer.css";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { motion } from "framer-motion";

export default function Footer() {
    useEffect(() => {
        AOS.init({ duration: 600, once: true });
    }, []);

    return (
        <Container fluid className="footer">
            <Row
                className="align-items-center text-center text-md-start g-3"
                data-aos="fade-up"
            >
                {/* Logo */}
                <Col xs={2} sm={1} md={1} className="mb-3 mb-sm-0 first_part">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Image src="/logo.jpg" className="footer_logo" roundedCircle />
                    </motion.div>
                </Col>

                {/* Content */}
                <Col xs={5} sm={3} md={6} className="footer_content mb-3 mb-sm-0">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <p>Kurslar</p>
                        <p>Akademy , 2024 - barcha huquqlar himoyalangan.</p>
                    </motion.div>
                </Col>

                {/* Social Icons */}
                <Col
                    xs={5}
                    sm={8}
                    md={5}
                    className="d-flex justify-content-center gap-3  icons p-0"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="d-flex gap-3 networks"
                    >
                        <FaFacebook className="text-primary social_network" />
                        <Image src="/instagram.png" className=" instagram social_network" />
                        <FaLinkedin className="linkedin social_network" />
                        <FaTelegram className="text-primary social_network" />
                        <FaYoutube className="text-danger social_network" />
                    </motion.div>
                    <Link className="license justifiy-content-xs-center">Litsenziya</Link>
                </Col>
            </Row>
        </Container>
    );
}
