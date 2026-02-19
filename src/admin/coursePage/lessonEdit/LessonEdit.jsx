import { useParams, useLocation, useNavigate } from "react-router-dom";
import {TopBar, TopBarActions} from "../../topBar/TopBar";
import { Container } from "react-bootstrap";
import { FaArrowLeftLong } from "react-icons/fa6";
import "./LessonEdit.css"
import DynamicTable from "../../dynamicTable/DynamicTable";
import React, {useState} from "react";
import {RiEditBoxFill} from "react-icons/ri";
import {BsTrashFill} from "react-icons/bs";

export default function LessonsEdit() {
    const { id } = useParams(); // URL dan modul ID sini oladi
    const location = useLocation();
    const navigate = useNavigate();


    const lessonData = location.state?.lesson || {
        id: 1,
        name: "Bugalteriya",
        price: "4 000 000",
        lesson: 3,
        term: 6,
        teacher: "Abdullayev Said Alisher o'g'li",
        status: "Active",
        date: "29.12.2025"
    };

    //Darslar darslari ro'yxati
    const [lesson, setLesson] = useState([
        {
            id: 1,
            name: "Kirish",
            video: 1,
            teacher: "Abdullayev Said Alisher o'g'li",
            status: "Active",
            date: "29.12.2025",
            see: <RiEditBoxFill/>,
            edit: <RiEditBoxFill/>,
            delete: <BsTrashFill/>,
        },
        {
            id: 2,
            name: "Bugalteriya fakturalar va schyot tushunchalari",
            video: 3,
            teacher: "Abdullayev Said Alisher o'g'li",
            status: "Active",
            date: "15.01.2026",
            see: <RiEditBoxFill/>,
            edit: <RiEditBoxFill/>,
            delete: <BsTrashFill/>
        },
        {
            id: 3,
            name: "Bugalteriya inermediate",
            video: 3,
            teacher: "Abdullayev Said Alisher o'g'li",
            status: "Active",
            date: "10.02.2026",
            see: <RiEditBoxFill/>,
            edit: <RiEditBoxFill/>,
            delete: <BsTrashFill/>
        },
        {
            id: 4,
            name: "Bugalteriya advance",
            video: 2,
            teacher: "Abdullayev Said Alisher o'g'li",
            status: "Active",
            date: "05.03.2026",
            see: <RiEditBoxFill/>,
            edit: <RiEditBoxFill/>,
            delete: <BsTrashFill/>
        }
    ]);
    // Tanlangan lesson
    const lessonItem = lesson.find(l => l.id === Number(id));
    // Darslar uchun columns konfiguratsiyasi
    const lessonslColumns = [
        {
            key: 'name',
            title: 'Dars nomi',
            width: '25%',
            sortable: true
        },
        {
            key: 'video',
            title: 'Video',
            width: '7%',
            sortable: true
        },
        {
            key: 'teacher',
            title: `O'qituvchi`,
            width: '20%',
            sortable: true
        },
        {
            key: 'status',
            title: 'Holati',
            width: '10%',
            sortable: true,
            render: (value) => (
                <span  className={`status ${
                    value === "Active" ? "active" : "pending"
                }`}>
                    {value}
                </span>
            )
        },
        {
            key: 'date',
            title: "Sana",
            width: '10%',
            sortable: true
        },
        {
            key: 'see',
            title: `Video ko'rish`,
            width: '10%',
            sortable: true,
        },
        {
            key: 'edit',
            title: 'Tahrirlash',
            width: '7%',
            sortable: true,
            render: (_, row) => (
                <RiEditBoxFill
                    color="green"
                    cursor="pointer"
                    title="Tahrirlash"
                    onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/admin/coursePage/lessonAdd/${row.id}`);
                    }}
                />
            )
        },
        {
            key: 'delete',
            title: `O'chirish`,
            width: '7%',
        }
    ];
    return<>
        <TopBar/>
        <TopBarActions addButtonText="Dars qo'shish +"
                       buttonMarginBottom="53px"
                       onAddClick={() => navigate("/admin/coursePage/lessonAdd", {
                       })}/>
        <Container fluid className={"container-lessons"}>
            <FaArrowLeftLong
                className="pred"
                onClick={() => navigate(-1)}
                style={{cursor: 'pointer', marginBottom: '15px'}}
            />
            {/* DynamicTable komponentini ishlatish*/}
            <DynamicTable
                data={lesson}
                columns={lessonslColumns}
                pageSize={10}
                searchable={false}
                sortable={true}
                pagination={true}
                onRowClick={(course) => console.log("Kurs tanlandi:", course)}
                striped={false}
                hover={true}
                bordered={true}
                responsive={true}
                className="mt-0" // ✅ Margin top yo'q
                tableClassName="table-lesson"
                headerClassName="table-header-lesson"
                showPageInfo={false} // ✅ Pagination info yo'q
            />
        </Container>
    </>
}