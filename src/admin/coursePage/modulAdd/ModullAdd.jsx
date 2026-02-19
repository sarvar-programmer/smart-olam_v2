import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import DynamicModal from "../../dynamic/DynamicModal";
import { IoClose } from "react-icons/io5";
import React, { useState } from "react";

import "./ModulAdd.css"

export default function ModuleAdd() {
    const navigate = useNavigate();
    const location = useLocation();
    const course = location.state?.course;
    const {id} = useParams();
    const moduleData = location.state?.module;

    // Modal state
    const [modal, setModal] = useState({
        show: false,
        title: "",
        message: "",
        children: null,
        onConfirm: null
    });

    // Form state
    const [form, setForm] = useState({
        name: moduleData?.name || "",
        term: moduleData?.term || "",
        price: moduleData?.price || ""
    });

    // Input o'zgartirish
    const handleChange = (field, value) => {
        setForm(prev => ({ ...prev, [field]: value }));
    };

    const [errors, setErrors] = useState({
        name: "",
        term: "",
        price: ""
    });


    // Saqlash bosilganda
    const handleSave = () => {
        let newErrors = { name: "", term: "", price: "" };

        if (!form.name.trim()) {
            newErrors.name = "Modul nomi bo‘sh";
        }

        if (!form.term.trim()) {
            newErrors.term = "Modul muddati bo‘sh";
        }

        if (!form.price) {
            newErrors.price = "Narx tanlanmagan";
        }

        setErrors(newErrors);

        if (newErrors.name || newErrors.term || newErrors.price) return;

        // tasdiqlash modali
        setModal({
            show: true,
            title: "Saqlashni tasdiqlash",
            message: "Modul ma'lumotlarini saqlashni tasdiqlaysizmi?",
            children: (
                <div className="bg-light p-3 rounded mt-2">
                    <strong>Modul nomi:</strong> {form.name}<br />
                    <strong>Muddati:</strong> {form.term}<br />
                    <strong>Narxi:</strong> {form.price} so'm
                </div>
            ),
            onConfirm: saveData
        });
    };

    // Ma'lumotlarni saqlash
    const saveData = () => {
        // Loading modal
        setModal({
            show: true,
            title: "Saqlanmoqda",
            message: "Modul ma'lumotlari saqlanmoqda...",
            children: null,
            onConfirm: null
        });

        // Demo saqlash
        setTimeout(() => {
            setModal({
                show: true,
                title: "Muvaffaqiyat",
                message: "Modul ma'lumotlari muvaffaqiyatli saqlandi!",
                children: null,
                onConfirm: () => navigate(-1)
            });
        }, 1500);
    };

    return (
        <>
            <Container fluid className="pb-1 ps-0 modul-add-container">
                <Card className="card-add-modul">
                    <IoClose
                        className="position-absolute close"
                        style={{ cursor: 'pointer' }}
                        onClick={() => navigate(-1)}
                    />

                    <Row>
                        <Col md={7} className="edit-col mt-5">
                            <Form className="left-edit-add d-grid gap-4">
                                <Form.Group className={"modul-form"}>
                                    <Form.Label className="edit-label-modul mb-3">Modul nomi</Form.Label>
                                    <Form.Control
                                        isInvalid={!!errors.name}
                                        onChange={(e) => {
                                            handleChange("name", e.target.value);
                                            setErrors(prev => ({ ...prev, name: "" }));
                                        }}
                                    />
                                    {errors.name && (
                                        <div className="text-danger px-2 py-1 info-error">
                                            {errors.name}
                                        </div>
                                    )}
                                </Form.Group>

                                <Form.Group className={"modul-form mt-2"}>
                                    <Form.Label className="edit-label-modul mb-3">Muddati</Form.Label>
                                    <Form.Control
                                        isInvalid={!!errors.term}
                                        onChange={(e) => {
                                            handleChange("term", e.target.value);
                                            setErrors(prev => ({ ...prev, term: "" }));
                                        }}
                                    />
                                    {errors.term && (
                                        <div className="text-danger px-2 py-1 info-error">
                                            {errors.term}
                                        </div>
                                    )}
                                </Form.Group>
                                <Button
                                    onClick={handleSave}
                                    className="modul-btn mt-3"
                                >
                                    Saqlash
                                </Button>
                            </Form>
                        </Col>
                        <Col md={5} className={"modul-right d-flex justify-content-center"}>
                            <Form.Group className={"modul-price"}>
                                <Form.Label className="edit-label-modul mb-3">Narxi</Form.Label>
                                <Form.Select
                                    isInvalid={!!errors.price}
                                    onChange={(e) => {
                                        handleChange("price", e.target.value);
                                        setErrors(prev => ({ ...prev, price: "" }));
                                    }}
                                >
                                    <option >100 000 so'm</option>
                                    <option >200 000 so'm</option>
                                    <option >300 000 so'm</option>
                                </Form.Select>
                                {errors.price && (
                                    <div className="text-danger px-2 py-1 info-error">
                                        {errors.price}
                                    </div>
                                )}
                            </Form.Group>
                        </Col>
                    </Row>
                    <div className="mt-4 text-danger edit-note">
                        <strong>Eslatma:</strong> agar to'lov shakli
                        <b> Naqd </b>
                        ko'rinishda bo'lsa admin tomonidan o'zgartirish
                        imkoni mavjud, aks holda barcha ma'lumotlar
                        <b> disabled </b>
                        ko'rinishida saqlanadi
                    </div>
                </Card>
            </Container>

            <DynamicModal
                show={modal.show}
                onHide={() => setModal(prev => ({ ...prev, show: false }))}
                title={modal.title}
                message={modal.message}
                onConfirm={modal.onConfirm}
                showCancel={modal.title === "Saqlashni tasdiqlash"}
            >
                {modal.children}
            </DynamicModal>
        </>
    );
}