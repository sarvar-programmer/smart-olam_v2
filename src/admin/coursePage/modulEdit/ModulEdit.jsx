import { Container } from "react-bootstrap";
import React, { useState } from "react";
import { useNavigate,useLocation } from "react-router-dom";
import {TopBar, TopBarActions} from '../../topBar/TopBar';
import "./ModulEdit.css"
import DynamicTable from "../../dynamicTable/DynamicTable";
import { RiEditBoxFill } from "react-icons/ri";
import { BsTrashFill } from 'react-icons/bs';
import { FaArrowLeftLong } from "react-icons/fa6";

export default function ModulEdit() {
    const navigate = useNavigate();
    const location = useLocation();
    // Location'dan kurs ma'lumotlarini olish
    const courseData = location.state?.course || {
        id: 1,
        name: "Bugalteriya",
        price: "4 000 000",
        modul: 3,
        term: 6,
        teacher: "Abdullayev Said Alisher o'g'li",
        status: "Active",
        date: "29.12.2025"
    };
    // Kurs modullari ro'yxati
    const [courses, setCourses] = useState([
        {
            id: 1,
            name: "Bugalteriya asoslari",
            price: "1 000 000",
            modul: 10,
            term: "1,5",
            teacher: "Abdullayev Said Alisher o'g'li",
            status: "Active",
            date: "29.12.2025",
            img: "edit",
            tahrirlash: "edit",
            delete: "trash"
        },
        {
            id: 2,
            name: "Bugalteriya o'rta",
            price: "1 000 000",
            modul: 9,
            term: "1,5",
            teacher: "Abdullayev Said Alisher o'g'li",
            status: "Active",
            date: "15.01.2026",
            img: "edit",
            tahrirlash: "edit",
            delete: "trash"
        },
        {
            id: 3,
            name: "Bugalteriya inermediate",
            price: "1 000 000",
            modul: 12,
            term: "1,5",
            teacher: "Abdullayev Said Alisher o'g'li",
            status: "Active",
            date: "10.02.2026",
            img: "edit",
            tahrirlash: "edit",
            delete: "trash"
        },
        {
            id: 4,
            name: "Bugalteriya advance",
            price: "1 000 000",
            modul: 15,
            term: "1,5",
            teacher: "Abdullayev Said Alisher o'g'li",
            status: "Active",
            date: "05.03.2026",
            img: "edit",
            tahrirlash: "edit",
            delete: "trash"
        }
    ]);
    // Modul uchun columns konfiguratsiyasi - SIZNING EXACT STYLE'LARINGIZ
    const modulColumns = [
        {
            key: 'name',
            title: 'Modul nomi',
            width: '20%',
            sortable: true,
            render: (value, row) => (
                <span className={"modul-name"}
                      style={{  cursor: "pointer", fontWeight: "500" }}
                      onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/admin/coursePage/lessonEdit/${row.id}`, {
                              state: { lesson: row }
                          });
                      }}
                >
            {value}
        </span>
            )
        },
        {
            key: 'price',
            title: 'Narxi',
            width: '15%',
            sortable: true
        },
        {
            key: 'modul',
            title: 'Darslar',
            width: '8%',
            sortable: true
        },
        {
            key: 'term',
            title: 'Muddat',
            width: '10%',
            sortable: true,
            render: (value) => `${value} oy`
        },
        {
            key: 'teacher',
            title: "O'qituvchi",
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
            title: 'Sana',
            width: '10%',
            sortable: true
        },
        {
            key: 'image',
            title: 'Rasm',
            width: '7%',
            render: () => (
                <RiEditBoxFill
                    color="green"
                    cursor="pointer"
                    title="Rasmni o'zgartirish"
                    onClick={(e) => {
                        e.stopPropagation();
                        console.log("Rasm o'zgartirish");
                    }}
                />
            )
        },
        {
            key: 'edit',
            title: 'Tahrirlash',
            width: '7%',
            render: (_, row) => (
                <RiEditBoxFill
                    color="green"
                    cursor="pointer"
                    title="Tahrirlash"
                    onClick={(e) => {
                        e.stopPropagation(); // row click bilan aralashmasligi uchun
                        navigate(`/admin/coursePage/modulAdd/${row.id}`, {
                            state: { course: courseData, module: row }
                        });
                    }}
                />
            )
        },
        {
            key: 'delete',
            title: "O'chirish",
            width: '7%',
            render: () => (
                <BsTrashFill
                    cursor="pointer"
                    title="O'chirish"
                    onClick={(e) => {
                        e.stopPropagation();
                        console.log("O'chirish");
                    }}
                />
            )
        }
    ];
    return<>
        <TopBar/>
        <TopBarActions  addButtonText="Modul qo'shish +"
                        buttonMarginBottom="53px"
                        onAddClick={() => navigate("/admin/coursePage/modulAdd", {
                            state: {
                                mode: "add",
                                courseId: 1,
                                courseName: "Bugalteriya"
                            }
                        })}/>
        <Container fluid className={"container-modul"}>
            <FaArrowLeftLong
                className="pred"
                onClick={() => navigate(-1)}
                style={{cursor: 'pointer', marginBottom: '15px'}}
            />
            {/* DynamicTable komponentini ishlatish*/}
            <DynamicTable
                data={courses}
                columns={modulColumns}
                pageSize={10}
                searchable={false} // ✅  search alohida
                sortable={true}
                pagination={true}
                onRowClick={(course) => console.log("Kurs tanlandi:", course)}
                striped={false}
                hover={true}
                bordered={true}
                responsive={true}
                className="mt-0" // ✅ Margin top yo'q
                tableClassName="table-custom" // ✅ Sizning class'ingiz
                headerClassName="table-header" // ✅ Sizning header class'ingiz
                showPageInfo={false} // ✅ Pagination info yo'q
            />
        </Container>
    </>
}