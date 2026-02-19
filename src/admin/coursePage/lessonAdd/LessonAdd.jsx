import { Container, Form, Button, Card } from "react-bootstrap";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import DynamicModal from "../../dynamic/DynamicModal";
import { IoClose } from "react-icons/io5";
import React, { useState } from "react";
import "./LessonAdd.css";

export default function LessonAdd() {
    const navigate = useNavigate();
    const location = useLocation();
    const course = location.state?.course;
    const { id } = useParams();
    const moduleData = location.state?.module;

    // Videolar ro'yxati
    const [videos, setVideos] = useState(
        moduleData?.videos?.map(v => ({
            file: v.file || null,
            url: v.url || "",
            name: v.name || ""
        })) || []
    );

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
        name: moduleData?.name || ""
    });

    // Xatolar
    const [errors, setErrors] = useState({
        name: "",
        videos: ""
    });

    // Input o'zgartirish
    const handleChange = (field, value) => {
        setForm(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: "" }));
        }
    };

    // Video tanlash
    const handleVideoChange = (e) => {
        const files = Array.from(e.target.files);

        const newVideos = files.map(file => ({
            file: file,
            url: URL.createObjectURL(file),
            name: file.name
        }));

        setVideos(prev => [...prev, ...newVideos]);

        if (errors.videos) {
            setErrors(prev => ({ ...prev, videos: "" }));
        }

        e.target.value = "";
    };

    // Video o'chirish
    const removeVideo = (index) => {
        if (videos[index].url && videos[index].url.startsWith('blob:')) {
            URL.revokeObjectURL(videos[index].url);
        }

        setVideos(prev => prev.filter((_, i) => i !== index));
    };

    // Saqlash bosilganda
    const handleSave = () => {
        let newErrors = { name: "", videos: "" };

        if (!form.name.trim()) {
            newErrors.name = "Dars nomi bo'sh";
        }

        if (videos.length === 0) {
            newErrors.videos = "Kamida bitta video qo'shishingiz kerak";
        }

        setErrors(newErrors);

        if (newErrors.name || newErrors.videos) return;

        // Tasdiqlash modali
        setModal({
            show: true,
            title: "Saqlashni tasdiqlash",
            message: "Dars ma'lumotlarini saqlashni tasdiqlaysizmi?",
            children: (
                <div className="bg-light p-3 rounded mt-2">
                    <strong>Dars nomi:</strong> {form.name}<br />
                    <strong>Videolar soni:</strong> {videos.length}<br />
                    <strong>Video nomlari:</strong>
                    <ul className="mb-0 mt-2">
                        {videos.map((video, index) => (
                            <li key={index}>{video.name || `Video ${index + 1}`}</li>
                        ))}
                    </ul>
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
            message: "Dars ma'lumotlari saqlanmoqda...",
            children: null,
            onConfirm: null
        });

        const formData = new FormData();
        formData.append("name", form.name);
        formData.append("moduleId", id || moduleData?.id);
        formData.append("courseId", course?.id);

        // Har bir videoni qo'shish
        videos.forEach((video, index) => {
            if (video.file) {
                formData.append(`videos[${index}]`, video.file);
            }
            if (video.name) {
                formData.append(`videoNames[${index}]`, video.name);
            }
        });

        // API ga so'rov
        // DEMO saqlash (backend yo‘q)
        setTimeout(() => {
            setModal({
                show: true,
                title: "Muvaffaqiyat",
                message: "Dars ma'lumotlari muvaffaqiyatli saqlandi!",
                children: null,
                onConfirm: () => navigate(-1)
            });
        }, 1200);
    };

    // Komponent unmount bo'lganda URL larni tozalash
    React.useEffect(() => {
        return () => {
            videos.forEach(video => {
                if (video.url && video.url.startsWith('blob:')) {
                    URL.revokeObjectURL(video.url);
                }
            });
        };
    }, []);

    return (
        <>
            <Container fluid className="pb-1 ps-0 lesson-add-container">
                <Card className="card-add-lesson">
                    <IoClose
                        className="position-absolute close"
                        style={{ cursor: 'pointer' }}
                        onClick={() => navigate(-1)}
                    />
                    <Form className="d-grid gap-5">
                        <Form.Group className={"lesson-form"}>
                            <Form.Label className="edit-label-lesson mb-2">Dars nomi</Form.Label>
                            <Form.Control
                                className={"lesson-name"}
                                value={form.name}
                                onChange={(e) => handleChange("name", e.target.value)}
                                isInvalid={!!errors.name}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.name}
                            </Form.Control.Feedback>
                        </Form.Group>

                        <div className={"lesson-form mt-2"}>
                            <Button type={"button"}
                                    className={"video-add"}
                                    onClick={() => document.getElementById("videoUpload").click()}
                            >
                                Video qo'shish +
                            </Button>
                        </div>


                        <div className={"d-flex video-box"}>
                            {videos.length === 0 ? (
                                <div className={"d-flex"}>
                                    <div className={"lesson-video default-video-box"}></div>
                                    <IoClose />
                                </div>
                            ) : (
                                videos.map((video, index) => (
                                    <div className={"d-flex"} key={index} style={{ flexDirection: "column", alignItems: "center", position: "relative" }}>
                                        <div className={"lesson-video d-flex"}>
                                            <video
                                                src={video.url}
                                                controls
                                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                            />
                                        </div>
                                        <IoClose className={"position-absolute delete-video"}
                                                 style={{ cursor: "pointer", marginTop: "5px" }}
                                                 onClick={() => removeVideo(index)}
                                        />
                                    </div>
                                ))
                            )}

                            {/* Hidden video input - ko'p fayl tanlash uchun multiple qo'shildi */}
                            <input
                                type="file"
                                accept="video/*"
                                id="videoUpload"
                                style={{ display: "none" }}
                                onChange={handleVideoChange}
                                multiple
                            />
                            {errors.videos && (
                                <div className="text-danger w-100">{errors.videos}</div>
                            )}
                        </div>

                        <Button type={"button"}
                                onClick={handleSave}
                                className="lesson-btn mt-3"
                        >
                            Saqlash
                        </Button>
                    </Form>
                    <div className="mt-4 text-danger lesson-note p-0">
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