import { Container, Navbar, Image } from "react-bootstrap";
import "./Header.css";
export default function Header() {
  return (
    <Navbar
      bg="light"
      expand="lg"
      fixed="top"
      className="shadow-sm px-3 login_navbar"
    >
      <Container fluid className="mx-3 cont">
        <Navbar.Brand href="#home" className="d-flex align-items-center m-0">
          <Image src="/logo.jpg" alt="Logo" roundedCircle className="me-2 logos" />
          <span className="brand_names ms-3">SMART OLAM</span>
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
}
