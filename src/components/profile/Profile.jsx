import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  JournalBookmarkFill,
  CollectionFill,
  AwardFill,
  CreditCard2FrontFill
} from "react-bootstrap-icons";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Profile.css";
import MyCourses from "./my_courses/MyCourses";
import Payments from "./payments/Payments";
import AllCourses from "./all_courses/AllCourses";
import Course2 from "./my_courses/course-2/Courses-2";

function Profile() {
  const [active, setActive] = useState("myCourses");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showSidebar, setShowSidebar] = useState(false);

  const renderContent = () => {
    switch (active) {
      case "myCourses":
        return (
          <MyCourses
            onOpenCourse={(course) => {
              setSelectedCourse(course);
              setActive("course-2");
            }}
          />
        );
      case "course-2":
        return (
          <Course2
            course={selectedCourse}
            onBack={() => setActive("myCourses")}
          />
        );
      case "payments":
        return <Payments />;
      case "allCourses":
        return <AllCourses />;
      default:
        return <MyCourses />;
    }
  };

  return (
    <Container fluid className="profile-container">
      <Row>
        {/* SIDEBAR */}
        <Col
          xs={12}
          md={3}
          lg={2}
          className={`sidebar ${
            showSidebar ? "d-block" : "d-none d-md-block"
          }`}
        >
          <div className="scrol_left">
            <div className="logo-section d-flex align-items-center">
              <img src="/logo.jpg" alt="logo" className="logo_icon" />
              <h6>SMART OLAM</h6>
            </div>

            <div className="menu">
              <p className="active-menu">
                <JournalBookmarkFill />
                <span
                  className={`ms-1 ${
                    active === "myCourses" ? "changeColor" : ""
                  }`}
                  onClick={() => {
                    setActive("myCourses");
                    setShowSidebar(false);
                  }}
                >
                  Mening kurslarim
                </span>
              </p>

              <p className="active-menu mt-4">
                <CollectionFill />
                <span
                  className={`ms-1 ${
                    active === "allCourses" ? "changeColor" : ""
                  }`}
                  onClick={() => {
                    setActive("allCourses");
                    setShowSidebar(false);
                  }}
                >
                  Barcha kurslar
                </span>
              </p>

              <p className="active-menu mt-4">
                <AwardFill />
                <span
                  className={`ms-1 ${
                    active === "certificates" ? "changeColor" : ""
                  }`}
                  onClick={() => {
                    setActive("certificates");
                    setShowSidebar(false);
                  }}
                >
                  Sertifikatlarim
                </span>
              </p>

              <p className="active-menu mt-4">
                <CreditCard2FrontFill />
                <span
                  className={`ms-1 ${
                    active === "payments" ? "changeColor" : ""
                  }`}
                  onClick={() => {
                    setActive("payments");
                    setShowSidebar(false);
                  }}
                >
                  To‘lovlar
                </span>
              </p>
            </div>
          </div>
        </Col>

        {/* MAIN CONTENT */}
        <Col xs={12} md={9} lg={10} className="main-content">
          <div className="top-bar d-flex justify-content-between align-items-center">
            {/* MOBILE MENU BUTTON */}
            <button
              className="btn btn-outline-secondary d-md-none"
              onClick={() => setShowSidebar(!showSidebar)}
            >
              ☰
            </button>

            <div className="user-info ms-auto">
              <span>Alisher Hakimov</span>
              <div className="status-dot"></div>
            </div>
          </div>

          <Row className="courses">{renderContent()}</Row>
        </Col>
      </Row>
    </Container>
  );
}

export default Profile;
