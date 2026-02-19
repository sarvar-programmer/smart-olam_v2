import React, { useState } from "react";
import { Container } from "react-bootstrap";
import {TopBar, TopBarActions }from "../topBar/TopBar";
import { RiEditBoxFill } from "react-icons/ri";
import { BsTrashFill } from 'react-icons/bs';
import DynamicTable from "../dynamicTable/DynamicTable";
import { useNavigate } from "react-router-dom";
import  "./CoursePage.css"


export default function CoursePage(){
    const navigate = useNavigate();
    const [courses, setCourses] = useState([
        {
            id: 1,
            name: "Bugalteriya",
            price: "4 000 000",
            modul: 3,
            term: 6,
            teacher: "Abdullayev Said Alisher o'g'li",
            status: "Active",
            date: "29.12.2025",
        },
        {
            id: 2,
            name: "Dasturlash",
            price: "5 000 000",
            modul: 4,
            term: 8,
            teacher: "Xalimov Bahodir Rustamovich",
            status: "Active",
            date: "15.01.2026",
        },
        {
            id: 3,
            name: "Grafik Dizayn",
            price: "3 500 000",
            modul: 2,
            term: 4,
            teacher: "Karimova Dilnoza Alisherovna",
            status: "Inactive",
            date: "10.02.2026",
        },
        {
            id: 4,
            name: "Ingliz tili",
            price: "2 800 000",
            modul: 3,
            term: 6,
            teacher: "Smith John David",
            status: "Active",
            date: "05.03.2026",
        },
        {
            id: 5,
            name: "Marketing",
            price: "4 200 000",
            modul: 3,
            term: 6,
            teacher: "Petrova Maria Ivanovna",
            status: "Active",
            date: "20.03.2026",
        }
    ]);


    // Kurs uchun columns konfiguratsiyasi - SIZNING EXACT STYLE'LARINGIZ
    const courseColumns = [
        {
            key: 'name',
            title: 'Kurs nomi',
            width: '15%',
            sortable: true,
            render: (value, row) => (
                <span
                    style={{ color: "#0d6efd", cursor: "pointer", fontWeight: "500" }}
                    onClick={(e) => {
                        e.stopPropagation(); // row clickni to‘xtatadi
                        navigate(`/admin/coursePage/modulEdit/${row.id}`, {
                            state: {
                                course: row,
                                mode: "edit"
                            }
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
            title: 'Modul',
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
                <span className={`status ${value === "Active" ? "active" : "inactive"}`}>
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
                    color="#6c757d"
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
                        e.stopPropagation(); // qator click bilan aralashmasligi uchun
                        navigate(`/admin/coursePage/courseEdit/${row.id}`, {
                            state: { course: row }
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
    return <>
        <TopBar />
        <TopBarActions  addButtonText="Kurs qo'shish +"
                        buttonMarginBottom="83px" onAddClick={() =>navigate("/admin/coursePage/courseEdit")}/>
        <Container fluid  className={"container-course"}>

            {/* DynamicTable komponentini ishlatish*/}
            <DynamicTable
                data={courses}
                columns={courseColumns}
                pageSize={10}
                searchable={false}
                sortable={true}
                pagination={true}
                onRowClick={(course) => console.log("Kurs tanlandi:", course)}
                striped={false}
                hover={true}
                bordered={true}
                responsive={true}
                className="mt-0"
                tableClassName="table-custom"
                headerClassName="table-header"
                showPageInfo={false} // ✅ Pagination info yo'q
            />
        </Container>
    </>
}