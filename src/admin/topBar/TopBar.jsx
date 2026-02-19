import { Navbar, Container, Button, Row, Col, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import "@fontsource/inter";
import React from "react";
import "./TopBar.css";

// Topbar - Navbar
export const TopBar = () => {
  const navigate = useNavigate();
  const adminName = localStorage.getItem("adminName") || "Akmal Ubaydullayev";

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
      <Navbar bg="white" className="px-4 shadow-sm admi-navbar">
        <Container fluid className="d-flex topbar-container">
          <Navbar.Brand className="fw-bold admin-brand-name">
            Smart Olam
          </Navbar.Brand>

          <div className="d-flex align-items-center gap-5">
            <span className="fw-semibold admin-name">{adminName}</span>
            <Button
                variant="primary"
                size="sm"
                className="signOut"
                onClick={handleLogout}
            >
              Sign Out
            </Button>
          </div>
        </Container>
      </Navbar>
  );
};

// TopBarActions - Search + Add Button
export const TopBarActions = ({
                                addButtonText = "Kurs qo'shish +",
                                buttonMarginBottom = "0",
                                // Yangi prop'lar:
                                onAddClick
                              }) => {
  return (
      <Container fluid className="container-course">
        <Row>
          <Col md={4} className="search-course">
            <div className="div-search">
              <FaSearch className="fa-icon" />
              <Form.Control
                  type="search"
                  placeholder="Qidirish..."
                  className="search-input"
              />
            </div>
          </Col>
          <Col md={8} className="text-end add-course">
            <div>
              <Button
                  variant="primary"
                  className="ms-auto add-btn"
                  style={{ marginBottom: buttonMarginBottom }}
                  onClick={onAddClick}
              >
                {addButtonText}
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
  );
};