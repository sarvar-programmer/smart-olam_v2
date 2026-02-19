import { Container, Row, Col, Image } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./HeaderCourses.css";

export default function HeaderCourses({ onClose }) {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 600, once: true });
  }, []);

  const courses = [
    { id: 1, title: "Frontend", duration: "6 oy", headerImage: "/logo.jpg" },
    { id: 2, title: "Frontend", duration: "7 oy", headerImage: "/logo.jpg" },
    { id: 3, title: "Frontend", duration: "5 oy", headerImage: "/logo.jpg" },
    { id: 4, title: "Frontend", duration: "4 oy", headerImage: "/logo.jpg" },
    { id: 5, title: "Frontend", duration: "3 oy", headerImage: "/logo.jpg" },
    { id: 6, title: "Frontend", duration: "8 oy", headerImage: "/logo.jpg" },
    { id: 7, title: "Frontend", duration: "6 oy", headerImage: "/logo.jpg" },
    { id: 8, title: "Frontend", duration: "6 oy", headerImage: "/logo.jpg" },
    { id: 9, title: "Frontend", duration: "6 oy", headerImage: "/logo.jpg" },
    { id: 10, title: "Kompyuter", duration: "6 oy", headerImage: "/logo.jpg" },
    { id: 11, title: "Backend", duration: "5 oy", headerImage: "/logo.jpg" },
    { id: 12, title: "Frontend", duration: "6 oy", headerImage: "/logo.jpg" },
  ];

  const handleCardClick = (course) => {
    onClose(); // ✅ DROPDOWNNI YOPADI
    navigate("/courses", { state: { course } });
    window.scrollTo(0, 0);
  };

  return (
    <Container className="header_courses" fluid>
      <Row>
        {courses.map((course, i) => (
          <Col
            key={course.id}
            xs={6}
            sm={6}
            md={6}
            lg={4}
            xl={4}
            className="course mb-4 course-item g-1"
            data-aos="fade-up"
            data-aos-delay={i * 80}
          >
            <div
              className="d-flex align-items-center"
              onClick={() => handleCardClick(course)}
              style={{ cursor: "pointer" }}
            >
              <Image
                src={course.headerImage}
                alt={course.title}
                rounded
                className="me-2"
              />
              <div>
                <p>{course.title} kursi</p>
                <p>Davomiyligi: {course.duration}</p>
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
