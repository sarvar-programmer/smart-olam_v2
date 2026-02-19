import { Navbar, Nav, Container, Image } from "react-bootstrap";
import { useState, useEffect, useRef } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import "./Header.css";
import HeaderCourses from "./HeaderCourses";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaArrowCircleRight } from "react-icons/fa";

export default function Header() {
  const [open, setOpen] = useState(false); // ✅ Kurslar dropdown
  const [navOpen, setNavOpen] = useState(false); // ✅ Mobile navbar
  const collapseRef = useRef(null);
  const navigateLogin = useNavigate();

  const handleClickL = () => {
    navigateLogin("/login");
  };
  useEffect(() => {
    AOS.init({ duration: 600, once: true });
  }, []);

  // ✅ Desktop scroll block
  useEffect(() => {
    if (open && window.innerWidth > 768) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => (document.body.style.overflow = "auto");
  }, [open]);

  // ✅ Outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!open) return;
      if (collapseRef.current && !collapseRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <>
      <Navbar
        expand="lg"
        bg="white"
        fixed="top"
        expanded={navOpen}
        onToggle={() => setNavOpen((prev) => !prev)}
        className="shadow-sm px-3 header-custom header"
      >
        <Container fluid className="mx-3">
          <Navbar.Brand className="d-flex align-items-center m-0">
            <Image src="/logo.jpg" roundedCircle className="me-2 logo" />
            <span className="brand_name ms-3">SMART OLAM</span>
          </Navbar.Brand>

          <Navbar.Toggle />

          <Navbar.Collapse>
            <Nav className="align-items-lg-center flex-column flex-lg-row">
              {/* ✅ KURSLAR */}
              <Nav.Link
                className="courses d-flex align-items-center"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setOpen((prev) => !prev);
                }}
              >
                Kurslar{" "}
                {open ? (
                  <FaChevronUp className="ms-1" />
                ) : (
                  <FaChevronDown className="ms-1" />
                )}
              </Nav.Link>

              {/* ✅ MOBILE DROPDOWN ICHIDA */}
              {open && (
                <div  ref={collapseRef}
                className={`collapse_card mobile ${open ? "open" : ""}`}>
                  <HeaderCourses onClose={() => setOpen(false)} />
                </div>
              )}
            </Nav>

            <Nav className="ms-auto align-items-center navbar_right">
              <Nav.Link
                onClick={handleClickL}
                href="#"
                className="access_header d-flex align-items-center justify-content-center"
              >
                <FaArrowCircleRight className="me-2 circle_right  " /> Kirish
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}
