import { Navbar, Nav, Container } from "react-bootstrap";
import { FaArrowCircleRight  } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Header.css"
import { useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";

function Header() {

  const navigate = useNavigate(); 
  const navigateLogin = useNavigate();
  const [show, setShow] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);

  const handleClick = () => {
    navigate("/"); 
  };

  

  const handleClickL = () => {
    navigateLogin("/login");
  }


  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.pageYOffset;

      if (currentScroll > lastScroll && currentScroll > 50) {
        // pastga scroll -> header yo'qolsin
        setShow(false);
      } else {
        // yuqoriga scroll -> header paydo bo'lsin
        setShow(true);
      }

      setLastScroll(currentScroll);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  return (
    <Navbar expand="lg" bg="white" className="shadow-sm px-3 header-custom" style={{
        top: show ? "0" : "-100px",
        transition: "top 0.3s",
      }}>
      <Container fluid className="mx-3">
        {/* Logo and Toggle */}
        <Navbar.Brand href="#" className="d-flex align-items-center">
          <img
            src="/logo.jpg"
            alt="Logo"
            className="me-2 img-c-h"
          />
          <span className="logo_name ms-3" onClick={handleClick}>SMART OLAM</span>
        </Navbar.Brand>

        {/* Toggler mobil */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        {/* Menyu */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="align-items-lg-center w-100">
            <Nav.Link href="#" className="about-course mx-lg-5 my-2 my-lg-0 text-center">
              Kurs haqida
            </Nav.Link>

            <Nav.Link onClick={handleClickL}
              href="#"
              className="access ms-lg-auto d-flex align-items-center justify-content-center"
            >
              <FaArrowCircleRight className="me-2 custom_arrowR"/> Kirish
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
