import React, { useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { ArrowLeft, PlayFill, ChevronRight, ChevronLeft } from "react-bootstrap-icons";
import "./Profile.css";
import { useNavigate } from "react-router-dom";
import Headers from "./Header";
import Tasks from "./Tasks";

export default function Profile() {
  const [openIndex, setOpenIndex] = useState(0);
  const navigate = useNavigate();

  const toggleAccordion = (i) => setOpenIndex(openIndex === i ? null : i);

  const modules = [
    {
      id: 1,
      title: "Lesson name",
      videos: [
        { id: 1, title: "Video name", url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4", poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJupolkfwx0DA_9BwsthV-323WqKU1SWVjig&s" },
        { id: 2, title: "Video name", url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",poster: "https://eflmagazine.com/wp-content/uploads/2019/12/LESSON-PLANNING.png" },
        { id: 3, title: "Video name", url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJUHSaetQfQYsgrQQgkcFZzq5j2u81__J-aA&s" },
        { id: 4, title: "Video name", url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRfezUzyGUe_MEADi5JX7ahndmF_9ZDBUiIQ&s" },
      ]
    },
    {
      id: 2,
      title: "Lesson name",
      videos: [
        { id: 1, title: "Video name", url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",poster: "https://eflmagazine.com/wp-content/uploads/2019/12/LESSON-PLANNING.png" },
        { id: 2, title: "Video name", url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm3egg68krbux3ubz86ZALWQWNaxIIxTsPpg&s" },
        { id: 3, title: "Video name", url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",poster: "https://get-edu.kz/wp-content/uploads/2020/04/helpbox-contact.jpg" },
        { id: 4, title: "Video name", url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk5wjVVEfV5BRHpV19oZ8oMCPvCZQhStMujA&s" },
      ]
    },
    {
      id: 3,
      title: "html",
      videos: [
        { id: 1, title: "Video name", url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",poster: "https://eflmagazine.com/wp-content/uploads/2019/12/LESSON-PLANNING.png" },
        { id: 2, title: "Video name", url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",poster: "https://eflmagazine.com/wp-content/uploads/2019/12/LESSON-PLANNING.png" },
        { id: 3, title: "Video name", url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",poster: "https://eflmagazine.com/wp-content/uploads/2019/12/LESSON-PLANNING.png" },
        { id: 4, title: "Video name", url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",poster: "https://eflmagazine.com/wp-content/uploads/2019/12/LESSON-PLANNING.png" },
      ]
    },
    {
      id: 4,
      title: "Css da vertical align",
      videos: [
        { id: 1, title: "Video name", url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",poster: "https://eflmagazine.com/wp-content/uploads/2019/12/LESSON-PLANNING.png" },
        { id: 2, title: "Video name", url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",poster: "https://eflmagazine.com/wp-content/uploads/2019/12/LESSON-PLANNING.png" },
        { id: 3, title: "Video name", url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4",poster: "https://eflmagazine.com/wp-content/uploads/2019/12/LESSON-PLANNING.png" },
        { id: 4, title: "Video name", url: "#" },
        { id: 5, title: "Video name", url: "#" },
        { id: 6, title: "Video name", url: "#" },
        { id: 7, title: "Video name", url: "#" },
        { id: 8, title: "Video name", url: "#" },
      ]
    },
  ];

  const courseTask = {
     id: 1,
     title: "Keyingi modulga o'tish uchun topshiriq",
     description: "Butun kursni o‘rganganingizdan keyin topshiring.",
     isSubmitted: false,
     isApproved: false
};

  const [activeModule, setActiveModule] = useState(modules[0]);
  const [activeVideo, setActiveVideo] = useState(modules[0].videos[0]);
  const [play, setPlay] = useState(false);
  const [tasks,setTask] = useState(false);

  const handleCardClick = () => {
    navigate("/profile");
    window.scrollTo(0,0)
  };

  const handleNext = () => {
  const currentIndex = activeModule.videos.findIndex(v => v.id === activeVideo.id);

  // Agar oxirgi video bo‘lsa – hech narsa qilmaydi
  if (currentIndex === activeModule.videos.length - 1) return;

  const nextVideo = activeModule.videos[currentIndex + 1];
  setActiveVideo(nextVideo);
  setPlay(false); // qaytadan poster ko'rsatish
};


const handlePrev = () => {
  const currentIndex = activeModule.videos.findIndex(v => v.id === activeVideo.id);

  // Agar birinchi video bo‘lsa – orqaga o‘tmaydi
  if (currentIndex === 0) return;

  const prevVideo = activeModule.videos[currentIndex - 1];
  setActiveVideo(prevVideo);
  setPlay(false);
};


  return (
    <Container>
      <Row className="header-fixed align-items-center py-3">
         <Headers/>
      </Row>
      <Row>
        <Col md={3}>
          <div className="left-scroll">
            
            {/* BACK BUTTON */}
            <div className="back-row" onClick={()=> handleCardClick()}>
              <ArrowLeft size={18} />
              <span>Mening kurslarim</span>
            </div>

            {/* COURSE TITLE */}
            <h2 className="course-title">
              Course<br />name
            </h2>

            {/* MODULES */}
            {modules.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <div className="module-box" key={index}>
                  <div
                    className="module-header"
                    onClick={() => {
                      toggleAccordion(index);
                      setActiveModule(item);
                      setActiveVideo(item.videos[0]);
                      setPlay(false);
                      setTask(false)
                    }}
                  >
                    <span className="id">{item.id}. {item.title}</span>
                  </div>

                  {isOpen && (
                    <div className="videos">
                      {item.videos.map((v) => (
                        <div
                          className={`video-item ${activeVideo.id === v.id ? "active-video" : ""}`}
                          key={v.id}
                          onClick={() => {
                            setActiveVideo(v);
                            setPlay(false);
                          }}
                          style={{
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            padding: "12px",
                          }}
                        >
                          <span className="video_play"><PlayFill size={15} className="play-icon" /></span>
                          <span>{v.title}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            {
              <Button variant="success" className="mt-3" onClick={()=> {setTask(true);toggleAccordion(-1)}}>
                {courseTask.title}
              </Button>
              
            }
          </div>
        </Col>

        {/* RIGHT SIDE */}
        <Col md={9} className="ps-5 pt-15">
            { !tasks
             ?  <div className="no-scroll">
          {/* VIDEO PLAYER */}
          <div 
            style={{
              width: "100%",
              height: "450px",
              background: "#000",
              borderRadius: 12,
              overflow: "hidden",
              position: "relative",
            }}
          >
              {!play && (
    <img
      src={activeVideo.poster}
      alt="poster"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  )}
            {!play ? (
              <div
                onClick={() => setPlay(true)}
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: 70,
                  height: 70,
                  background: "rgba(255,140,0,0.9)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <PlayFill size={40} color="#fff" />
              </div>
            ) : (
              <video
                src={activeVideo.url}
                controls
                autoPlay={play} 
                poster={activeVideo.poster}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            )}
          </div>

          {/* NEXT BUTTON */}
          <div className="text-center mt-3">
              <Button 
    variant="link" 
    style={{ fontSize: 20, textDecoration: "none" }}
    onClick={handlePrev}
  >
   <ChevronLeft size={16}/> Oldingi
  </Button>

  <Button 
    variant="link" 
    style={{ fontSize: 20, textDecoration: "none" }}
    onClick={handleNext}
  >
    Keyingi <ChevronRight size={16}/>
  </Button>
          </div>
           </div>
           : <Tasks/>
            }
          
        
        </Col>
      </Row>
    </Container>
  );
}
