import React, { useState } from "react";
import { Card, Button, Form, Alert, Badge } from "react-bootstrap";
import "./Tasks.css";

function Tasks() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      text: "1-vazifa: HTML bo‘yicha kichik kod yozing",
      description: `
        • <h1> sarlavha yozing
        • <p> tagida matn yozing
        • 3 ta elementdan iborat <ul> ro‘yxat yarating.
        Tayyor bo‘lgan HTML kodni rasm yoki fayl ko‘rinishida yuklang.
      `,
      file: null,
      grade: 5,
      gradeStatus: "ACTIVE",
    },

    {
      id: 2,
      text: "2-vazifa: CSS bilan sahifa bezang",
      description: `
        • Body fon rangini o‘zgartiring
        • Matnni markazga joylashtiring (text-align: center)
        • Bitta qizil rangli button yarating
        • Button hover bo‘lganda rang o‘zgarsin.
        Natijani jpg/png ko‘rinishida yoki .zip qilib jo‘nating.
      `,
      file: null,
      grade: 4,
      gradeStatus: "SUCCESS",
    },

    {
      id: 3,
      text: "3-vazifa: JavaScriptda funksiya yozing",
      description: `
        Vazifa:
        "square(n)" funksiyasini yozing.
        Funksiya argument sifatida n qabul qiladi va n*n qiymatini qaytaradi.

        Misol:
        square(4) → 16
        square(10) → 100

        Funksiyani .js fayl yoki rasm ko‘rinishida yuklang.
      `,
      file: null,
      grade: 3,
      gradeStatus: "SUCCESS",
    },
    {
      id: 4,
      text: "4-vazifa: JavaScriptda funksiya yozing",
      description: `
        Vazifa:
        "square(n)" funksiyasini yozing.
        Funksiya argument sifatida n qabul qiladi va n*n qiymatini qaytaradi.

        Misol:
        square(4) → 16
        square(10) → 100

        Funksiyani .js fayl yoki rasm ko‘rinishida yuklang.
      `,
      file: null,
      grade: 5,
      gradeStatus: "SUCCESS",
    },
  ]);

  const handleFileChange = (taskId, file) => {
    setTasks((tasks) =>
      tasks.map((task) =>
        task.id === taskId ? { ...task, file: file } : task
      )
    );
  };

  const handleSingleSubmit = (taskId) => {
    const task = tasks.find((t) => t.id === taskId);

    if (!task.file) {
      alert("Iltimos, ushbu vazifa uchun fayl yuklang!");
      return;
    }

    console.log("Yuborilayotgan fayl:", task);
    alert(`"${task.text}" topshirildi!`);
    updateGradeStatus(task.id, "WAIT")
  };

  const handleAllSubmit = () => {
    const notUploaded = tasks.filter((task) => task.file === null);

    if (notUploaded.length > 0) {
      alert(
        `Iltimos, barcha tasklarga fayl yuklang! Yuklanmagan: ${notUploaded.length} ta`
      );
      return;
    }

    console.log("Yuborilayotgan barcha fayllar:", tasks);
    alert("Barcha vazifalar muvaffaqiyatli yuborildi!");
  };

  const updateGradeStatus = (taskId, newStatus) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, gradeStatus: newStatus } : task
      )
    );
  };

  function checkTask(task) {
    
    if (task.gradeStatus === "ACTIVE") {
      return (
        <>
          <Form.Group>
            <Form.Control
              type="file"
              className="file-input"
              accept="image/*,.pdf,.doc,.docx,.zip,.rar"
              onChange={(e) =>
                handleFileChange(task.id, e.target.files[0])
              }
            />
          </Form.Group>

          {task.file && (
            <div className="file-name">Yuklandi: {task.file.name}</div>
          )}

          <Button
            className="mt-2"
            variant="primary"
            onClick={() => handleSingleSubmit(task.id)}
          >
            Yuborish
          </Button>
        </>
      );
    }

    if (task.gradeStatus === "WAIT") {
      return (
        <Alert variant="warning" className="text-center fw-bold">
          Baholanish kutilmoqda...
        </Alert>
      );
    }

    if (task.gradeStatus === "RESUBMIT") {
      return (
        <Alert
          variant="danger"
          className="d-flex justify-content-between align-items-center fw-bold"
        >
          <span>Topshiriq qayta topshirilishi kerak!</span>
          <Button
            variant="warning"
            onClick={() => updateGradeStatus(task.id, "ACTIVE")}
          >
            Qayta topshirish
          </Button>
        </Alert>
      );
    }
    if(task.gradeStatus === 'SUCCESS') {
      return (
        
    <Alert
      variant="success"
      className="d-flex justify-content-between align-items-center fw-bold"
    >
      <span>Vazifa bajarildi</span>

      <Badge
        bg="warning"
        pill
        text="dark"
        style={{
          fontSize: "16px",
          padding: "10px 16px",
          minWidth: "40px",
          textAlign: "center",
        }}
      >
        {task.grade}
      </Badge>
    </Alert>
  );
    }
  }

  const allSuccess = tasks.every(task => task.gradeStatus === "SUCCESS");

  return (
    <div className="task-container">
      <h2 className="task-title">Vazifalar bo‘limi</h2>

      <Alert variant="info" className="instruction-box">
        Har bir vazifani bajaring va jpg, png, pdf yoki docx ko‘rinishida yuklang.
        Har bir vazifani alohida yuborishingiz mumkin.
      </Alert>

      {tasks.map((task) => (
        <Card key={task.id} className="task-card shadow-sm">
          <Card.Body>
            <Card.Title>{task.text}</Card.Title>

            <pre className="task-description">{task.description}</pre>

            {checkTask(task)}
          </Card.Body>
        </Card>
        
      ))}

     {allSuccess && (
  <Button
    variant="success"
    className="global-submit-btn"
    // onClick={handleAllSubmit}
  >
    Keyingi modulga o'tish
  </Button>
)}

      
    </div>
  );
}

export default Tasks;
