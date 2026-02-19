import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import React, { useState } from "react";
import { IoClose } from "react-icons/io5";
import "./StudentEdit.css";
import { usersData } from "../Student";

export default function StudentEdit() {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    // Qaysi tabdan kelganligini aniqlash
    const fromTab = location.state?.fromTab || "all";

    // Agar kurs bilan kelgan bo'lsa, o'quvchi ma'lumotlarini olish
    const selectedCourse = location.state?.selectedCourse;
    const student = location.state?.student || usersData.find(u => u.id === Number(id));

    const [paymentMethod, setPaymentMethod] = useState("Naqd"); // default
    const isCash = paymentMethod === "Naqt";

    if (!student) {
        return <p>O‘quvchi topilmadi</p>;
    }

    return (
        <Container fluid className="mt-4">
            <Card className={"payment-form"}>
             <IoClose className={"ms-auto close"} onClick={() => {
                 // Agar kurs bilan kelgan bo'lsa, o'quvchining kurslar sahifasiga qaytish
                 if (selectedCourse) {
                     navigate(`/admin/students`, {
                         state: {
                             activeTab: fromTab,
                             selectedStudent: student // Tanlangan o'quvchini saqlab qolish
                         }
                     });
                 } else {
                     // Oddiy o'quvchilar ro'yxatiga qaytish
                     navigate("/admin/students", {
                         state: { activeTab: fromTab }
                     });
                 }
             }} />
              <Row>
                  <Col md={7}>
                      <Form.Group className={"course-form"}>
                          <Form.Label className={"label"}>Kurs nomi</Form.Label>
                          <Form.Control
                              className={"inputs course-name"}
                              type="text"
                              value={selectedCourse?.modulNomi || "SWITCH"}
                              disabled={!isCash}
                          />
                      </Form.Group>
                  </Col>
                  <Col md={5}>
                      <Form.Group className={"course-form"}>
                          <Form.Label className={"label"}>To’lov vaqti</Form.Label>
                          <Form.Control
                              type="date"
                              value={selectedCourse?.tolovVaqti || "2025-12-12"}
                              disabled={!isCash}
                              className={"inputs course-date"}
                          />
                      </Form.Group>
                  </Col>
                  <Col md={5} className={"bottom-col"}>
                      <Form.Group className={"course-form"}>
                          <Form.Label className={"label"}>To’lov summasi</Form.Label>
                          <Form.Control
                              type="text"
                              value={`${selectedCourse?.tolovSummasi?.toLocaleString() || "2 500 000"} so'm`}
                              disabled
                              className={"inputs course-price"}
                          />
                      </Form.Group>
                  </Col>
                  <Col md={2} className={"bottom-col"}>
                      <Form.Group className={"course-form"}>
                          <Form.Label className={"label"}>To’lov shakli</Form.Label>
                          <Form.Control
                              className={"inputs course-payment"}
                              as="select"
                              value={paymentMethod}
                              onChange={(e) => setPaymentMethod(e.target.value)}
                          >
                              <option>Naqd</option>
                              <option>Plastik</option>
                              <option>Online</option>
                          </Form.Control>
                      </Form.Group>
                  </Col>
                  <Col md={5} className={"bottom-col"}>
                      <Form.Group className={"course-form"}>
                          <Form.Label className={"label"}>O’quv jarayoni</Form.Label>
                          <Form.Control
                              className={"inputs course-status"}
                              type="text"
                              value={selectedCourse?.holat || "Davom etmoqda"}
                              disabled={!isCash}
                          />
                      </Form.Group>
                  </Col>
              </Row>
                <Button  className={"save"}>Saqlash</Button>
                <p  className={"note"}>
                    Eslatma: agar to’lov shakli Naqt ko’rinishda bo’lsa admin tomonidan o’zgartirish imkoni mavjud, aks holatda barcha ma’lumotlar disabled ko’rinishida saqlanadi.
                </p>
            </Card>
        </Container>
    );
}
