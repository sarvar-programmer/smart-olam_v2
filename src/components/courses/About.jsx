import React, { useEffect } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import Module from "./Module";

import Restange from "/Rectangle.png";

import "./About.css";

const modules = [
  {
    id: "modul1",
    title: "1-modul",
    lessons: [
      "Hello world dasturi", "If-else sharti", "For loop", "Array bilan ishlash",
      "Functionlar", "Hello world dasturi", "If-else sharti", "For loop",
      "Array bilan ishlash", "Functionlar",
    ],
  },
  {
    id: "modul2",
    title: "2-modul",
    lessons: [
      "Object tushunchasi", "DOM bilan ishlash", "React asoslari", "Component yaratish",
      "Props va State", "Object tushunchasi", "DOM bilan ishlash", "React asoslari",
      "Component yaratish", "Props va State",
    ],
  },
  {
    id: "modul3",
    title: "3-modul",
    lessons: [
      "API chaqirish", "Axios bilan ishlash", "React Router", "Authentication",
      "CRUD amallar", "API chaqirish", "Axios bilan ishlash",
    ],
  },
];

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <Container fluid className="px-3 pt-5 mt-5 p-md-4">

      {/* Header */}
      <Row className="my-4 my-md-5 mx-md-5 align-items-center text-center text-md-start">
        <Col xs={12} md={7}>
          <motion.img
            src="/courses_image.png"
            alt="Java Backend"
            className="img-fluid"
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          />
        </Col>

        <Col xs={12} md={5} className="d-flex justify-content-center mt-4 mt-md-0">
          <motion.h1
            className="fw-bold display-5 display-md-3 text-center"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2 }}
          >
            Java Backend <br /> kursi
          </motion.h1>
        </Col>
      </Row>

      {/* Info section */}
      <Row className="mx-md-5 bg_custom bg_change p-4 rounded-4 text-center text-md-start">
        
        <Col xs={12} md={4} className="mb-4 mb-md-0 d-flex justify-content-center">
          <motion.img
            src="/green_shape.png"
            alt="not found"
            className="img-fluid"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
          />
        </Col>

        <Col xs={12} sm={6} md={3} className="mt-3" data-aos="fade-right">
          <img src="/time.png" alt="Time" width={64} className="mx-auto d-block" />
          <h2 className="mt-3 courses_text_basic text-center">Davomiyligi</h2>
          <p className="course_text color_t text-center">6 oy</p>
        </Col>

        <Col xs={12} sm={6} md={5} className="mt-4 mt-sm-0" data-aos="fade-left">
          <img src="/house.png" alt="Online" width={64} className="mx-auto d-block" />
          <h2 className="mt-3 courses_text_basic text-center">Onlayn</h2>
          <p className="course_text color_t text-center">Hohlagan vaqtingizda</p>
        </Col>

      </Row>

      {/* Kursda nimalar o‘rganasiz */}
      <Row className="mx-md-5 bg_change p-4 p-md-5 mt-4 rounded-4 justify-content-center">

        <h1 className="mb-5 display-5 text-center" data-aos="fade-up">
          Kursda nimalar <br /> o’rganasiz
        </h1>

        {[ 
          {title:"Video darslarni ko’rib borish", img: "/self-learning.png", text:"Talaba video darslarni onlayn ko’rib borish imkoniyatiga ega"},
          {title:"Live chat da ishtirok etish", img: "/live-chat.png", text:"Talabalar mahoratlarini oshirish maqsadida haftada 3 marta online darslar mavjud"},
          {title:"Amaliy mashg’ulotlar", img: "/planning.png", text:"Darslar bo‘yicha muntazam amaliy mashqlar berib boriladi"}
        ].map((item, i) => (
          <Col
            key={i}
            xs={12}
            sm={6}
            md={4}
            className="mt-3 col_width"
            data-aos="zoom-in"
            data-aos-delay={i * 200}
          >
            <Card className="p-3 h-100 custom_shadow">
              <Card.Body className="d-flex flex-column text-center">
                <h4>{item.title}</h4>

                <p className="t_content color_t mt-3">{item.text}</p>

                <div className="mt-auto">
                  <img src={item.img} alt="not found" className="img-fluid mt-3" />
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}

        <h1 className="mt-5 text-center">Kurs bo'yicha</h1>
      </Row>

      {/* Sertifikat */}
      <Row className="text-center mx-md-5 mt-5 align-items-center">
        <Col xs={12} md={6} className="mb-4 mb-md-0">
          <img src={Restange} alt="" className="img-fluid" />
        </Col>

        <Col xs={12} md={6}>
          <p className="sertificat_title">
            Sertifikat kursni to‘liq tugatgandan so‘ng beriladi
          </p>
        </Col>
      </Row>

      <Row className="mt-4">
        <Module modules={modules} />
      </Row>

    </Container>
  );
};

export default About;
