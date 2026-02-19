import React, { useState } from "react";
import { ArrowLeft, PlayFill, ChevronDown, CircleFill } from "react-bootstrap-icons";
import "./Course-2.css";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";



function Course2({ course, onBack }) {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState(null); // birinchi default ochilgan

   useEffect(() => {
      AOS.init({ duration: 600, once: true });
    }, []);


  const modules = [
    {
      id: 1,
      title: "Course name",
      lessons: 80,
      tasks: 264,
      status: true,
      videos: [
        { id: 1, title: "1.1 Lesson name", count: "2 ta video" },
        { id: 2, title: "1.2 Lesson name", count: "2 ta video" },
        { id: 3, title: "1.3 Lesson name", count: "2 ta video" },
        { id: 4, title: "1.4 Lesson name", count: "2 ta video" },
        { id: 5, title: "1.5 Lesson name", count: "2 ta video" }
      ]
    },
    {
      id: 2,
      title: "Course name",
      lessons: 80,
      tasks: 264,
      status: false,
      videos: [
        { id: 1, title: "2.1 Lesson name", count: "3 ta video" },
        { id: 2, title: "2.2 Lesson name", count: "2 ta video" },
        { id: 3, title: "1.3 Lesson name", count: "2 ta video" },
        { id: 4, title: "1.4 Lesson name", count: "2 ta video" },
        { id: 5, title: "1.5 Lesson name", count: "2 ta video" },
        { id: 6, title: "1.6 Lesson name", count: "2 ta video" },
        { id: 7, title: "1.7 Lesson name", count: "2 ta video" },
        { id: 8, title: "1.8 Lesson name", count: "2 ta video" }
      ]
    }
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };


  const handleCardClick = (profile) => {
    navigate("/videos-profile", {state:{profile}});
    window.scrollTo(0,0)
  };

  const checkModule = (status,index) => {
    if(status === true) {
      toggleAccordion(index)
    }else {
      showMessage("Oldingi modul vazifalarini bajarmagansiz!")
    }
  }

  const showMessage = (text) => {
    setMessage(text);
    setVisible(true);
    setTimeout(() => {
      setVisible(false);
    }, 4000);
  };

  return (
    <div className="course-details-container">
     <div className={`top-alert ${visible ? "show" : ""}`}>
        {message}
      </div>
      {/* Back */}
      <div className="back-row" onClick={onBack}>
        <ArrowLeft size={20} className="back-icon" />
        <span className="back-text">MENING KURSLARIM</span>
      </div>

      {/* Title */}
      <h2 className="course-title">{course?.name || "Course name"}</h2>

      <div className="modules-wrapper">
        {modules.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div className="module-card" key={item.id}>
              
              {/* HEADER */}
              
              <div className="module-card-top" onClick={() => checkModule(item.status,index)}>
                <div className="module-card-left">
                  <span className="module-index">
                    {isOpen ? <PlayFill className="play-icon" /> : `${item.id}.`}
                  </span>
                  <span className="module-title">{item.title}</span>
                  
                </div>
                <ChevronDown size={27} className={`arrow-icon ${isOpen ? "rotate" : ""}`} />
              </div>
              {/* Statistika */}
                  <div className="module-card-bottom">
                    <div>
                      <p className="stats-title">Darslar soni</p>
                      <p className="stats-value">{item.lessons} ta</p>
                    </div>
                    <div>
                      <p className="stats-title">Topshiriqlar soni</p>
                      <p className="stats-value">{item.tasks} ta</p>
                    </div>
                  </div>

              {/* CONTENT (faqat ochilganda chiqadi) */}
              {isOpen && (
                <>
                  
                  {/* Darslar ro'yxati — aynan rasmda ko‘ringanidek */}
                  <div className="lessons-list">
                    {item.videos.map((video) => (
                      <div className="lesson-item" key={video.id}>
                        <div className="lesson-left">
                          <CircleFill size={13} className="green-dot" />
                          <span className="lesson-title"  onClick={()=> handleCardClick(item)}>{video.title}</span>
                        </div>
                        <span className="lesson-count">{video.count}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
}

export default Course2;
