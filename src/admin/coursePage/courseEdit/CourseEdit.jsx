import React, { useState, useRef, useEffect } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";
import { IoClose } from "react-icons/io5";
import { MdAddPhotoAlternate  } from "react-icons/md";
import DynamicModal from "../../dynamic/DynamicModal";
import "./CourseEdit.css";

export default function CourseEdit() {
    const navigate = useNavigate();
    const location = useLocation();
    const course = location.state?.course;
    const fileInputRef = useRef(null);
    const [imagePreview, setImagePreview] = useState(null);

    // Form state
    const [formData, setFormData] = useState({
        name: course?.name || "",
        teacher: course?.teacher || ""
    });

    // Modal state - barcha holatlar uchun
    const [modalConfig, setModalConfig] = useState({
        show: false,
        title: "",
        showAlert: false,
        alertVariant: "info",
        alertTitle: "",
        alertMessage: "",
        alertPosition: "modal-body",
        showCloseButton: true,
        showCancel: true,
        showConfirm: true,
        onConfirm: null,
        confirmText: "Ha",
        confirmVariant: "primary",
        isLoading: false,
        children: null
    });

    // Form o'zgartirish
    const handleChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const [errors, setErrors] = useState({
        name: "",
        teacher: "",
        image: ""
    });


    // Saqlash bosilganda (Error alert modalda)
    const handleSave = () => {
        let newErrors = { name: "", teacher: "", image: "" };

        if (!formData.name.trim()) {
            newErrors.name = "Kurs nomi bo‘sh";
        }

        if (!formData.teacher.trim()) {
            newErrors.teacher = "O‘qituvchi bo‘sh";
        }

        if (!imagePreview) {
            newErrors.image = "Rasm tanlanmagan";
        }

        setErrors(newErrors);

        if (newErrors.name || newErrors.teacher || newErrors.image) return;

        // TASDIQLASH MODALI (faqat confirm uchun)
        setModalConfig({
            show: true,
            title: "Saqlashni tasdiqlash",
            showCloseButton: true,
            showCancel: true,
            showConfirm: true,
            onConfirm: handleConfirmSave,
            confirmText: "Ha, tasdiqlash",
            confirmVariant: "success",
            isLoading: false,
            children: (
                <>
                    <p>Kurs ma'lumotlarini saqlashni tasdiqlaysizmi?</p>
                    <div className="bg-light p-3 rounded">
                        <strong>Kurs nomi:</strong> {formData.name}<br />
                        <strong>O‘qituvchi:</strong> {formData.teacher}
                    </div>
                </>
            )
        });
    };

    // Modalda tasdiqlash (Saqlash jarayoni)
    const handleConfirmSave = () => {
        // Loading holatini yoqamiz
        setModalConfig(prev => ({ ...prev, isLoading: true }));

        // API chaqiruv simulyatsiyasi
        setTimeout(() => {
            // Muvaffaqiyatli saqlandi - success alert modal
            setModalConfig({
                show: true,
                title: "Muvaffaqiyatli",
                showAlert: true,
                alertVariant: "success",
                alertTitle: "Muvaffaqiyatli saqlandi!",
                alertMessage: "Kurs ma'lumotlari saqlandi. Sahifa yopilmoqda...",
                alertPosition: "modal-top",
                showCloseButton: false, // X (close) tugmasini o'chiramiz
                showCancel: false,
                showConfirm: false,
                isLoading: false,
                children: null
            });

            // 2 sekunddan keyin orqaga qaytish
            setTimeout(() => {
                setModalConfig(prev => ({ ...prev, show: false }));
                navigate(-1);
            }, 2000);
        }, 1500);
    };

    // Modalni yopish
    const handleModalClose = () => {
        setModalConfig(prev => ({ ...prev, show: false }));
    };

    // SELECT O'ZGARGANDA FILE OCHISH
    const handleSelectChange = (e) => {
        if (e.target.value === "image") {
            fileInputRef.current.click();
        }
    };

    // FILE TANLANGANDA RASMNI SAQLASH
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImagePreview(URL.createObjectURL(file));
        }
    };

    return (
        <>
            <Container fluid className={"pb-1 ps-0"} >
                <Card className={"card-edit"}>
                    {/* Eski Alert componentlari O'CHIRILDI */}

                    {/* Close button */}
                    <IoClose
                        className="position-absolute close"
                        style={{ cursor: 'pointer' }}
                        onClick={() => navigate(-1)}
                    />
                    <Row>
                        <Col md={7} className="edit-col mt-5">
                            <Form className={"left-edit d-grid gap-4"} >
                                <Form.Group className="mb-2 mt-2">
                                    <Form.Label className={"edit-label"}>Kurs nomi</Form.Label>
                                    <Form.Control
                                        value={formData.name}
                                        isInvalid={!!errors.name}
                                        onChange={(e) => {
                                            handleChange("name", e.target.value);
                                            setErrors(prev => ({ ...prev, name: "" }));
                                        }}
                                    />
                                    {errors.name && (
                                        <div className="text-danger px-3 py-1 error-info">
                                            {errors.name}
                                        </div>
                                    )}
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label className={"edit-label"}>O'qituvchi</Form.Label>
                                    <Form.Control
                                        value={formData.teacher}
                                        isInvalid={!!errors.teacher}
                                        onChange={(e) => {
                                            handleChange("teacher", e.target.value);
                                            setErrors(prev => ({ ...prev, teacher: "" }));
                                        }}
                                    />
                                    {errors.teacher && (
                                        <div className="text-danger px-3 py-1 error-info">
                                            {errors.teacher}
                                        </div>
                                    )}
                                </Form.Group>

                                <div className="d-flex gap-0 mt-2">
                                    <Button
                                        onClick={handleSave}
                                        className={"edit-btn"}
                                    >
                                        Saqlash
                                    </Button>
                                </div>
                            </Form>
                        </Col>

                        <Col md={5} className="edit-col">
                            <div className="rounded">
                                <Form.Label className={"edit-label"}>Rasm qo'shish</Form.Label>
                                <Form.Select className="mb-4 add-img"
                                             value={""}
                                             defaultValue=""
                                             onChange={handleSelectChange}>
                                    <option value="" disabled>Select</option>
                                    <option value={"image"}>Rasm</option>
                                    <option>JPG</option>
                                </Form.Select>
                                <input
                                    type="file"
                                    accept="image/*"
                                    ref={fileInputRef}
                                    style={{ display: "none" }}
                                    onChange={handleImageChange}
                                />
                                <Card className="img-card d-flex justify-content-center align-items-center">
                                    {imagePreview ? (
                                        <img
                                            src={imagePreview}
                                            alt="Preview"
                                            style={{
                                                width: "100%",
                                                height: "100%",
                                                objectFit: "cover",
                                                borderRadius: "8px"
                                            }}
                                        />

                                    ) : (
                                        <MdAddPhotoAlternate className="upload opacity-25" />
                                    )}
                                </Card>
                                {errors.image && (
                                    <div className="text-danger px-5 py-1 rounded  text-center error-info"  >
                                        {errors.image}
                                    </div>
                                )}
                            </div>
                        </Col>
                    </Row>

                    <div className="mt-4 text-danger edit-note ps-4">
                        <strong>Eslatma:</strong> agar to'lov shakli
                        <b> Naqd </b>
                        ko'rinishda bo'lsa admin tomonidan o'zgartirish
                        imkoni mavjud, aks holda barcha ma'lumotlar
                        <b> disabled </b>
                        ko'rinishida saqlanadi
                    </div>
                </Card>
            </Container>

            {/* Dynamic Modal - Barcha holatlar uchun 1 ta modal */}
            <DynamicModal
                show={modalConfig.show}
                onHide={handleModalClose}
                title={modalConfig.title}
                onConfirm={modalConfig.onConfirm}
                confirmText={modalConfig.confirmText}
                confirmVariant={modalConfig.confirmVariant}
                cancelText="Bekor qilish"
                isLoading={modalConfig.isLoading}
                showCancel={modalConfig.showCancel}
                showConfirm={modalConfig.showConfirm}
                showCloseButton={modalConfig.showCloseButton}
            >
                {modalConfig.children}
            </DynamicModal>
        </>
    );
}