import {Container, Button, Card } from "react-bootstrap";
import {TopBar, TopBarActions} from "../topBar/TopBar";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useState, useEffect } from "react";
import { BsTrashFill } from 'react-icons/bs';
import { RiEditBoxFill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import DynamicTable from "../dynamicTable/DynamicTable";
import "./Student.css";
// O'quvchilar/Talabgorlar/Bitiruvchilar...
export const usersData = [
    {
        id: 1,
        fio: "Azizov Karim Latipovich",
        talabaId: "#4542",
        payment: 12000000,
        status: "Davom etmoqda",
        phone: "+998994323434",
        password: "QAA324454",
        type: "student",
    },
    {
        id: 2,
        fio: "Azizov Karim Latipovich",
        talabaId: "#4542",
        payment: 0,
        status: "Talabgor",
        phone: "+998994323434",
        password: "QAA324454",
        type: "applicant",
    },
    {
        id: 3,
        fio: "Azizov Karim Latipovich",
        talabaId: "#4542",
        payment: 12000000,
        status: "Bitiruvchi",
        phone: "+998994323434",
        password: "QAA324454",
        type: "graduate",
    },
    {
        id: 4,
        fio: "Azizov Karim Latipovich",
        talabaId: "#4542",
        payment: 0,
        status: "Yopiq",
        phone: "+998994323434",
        password: "QAA324454",
        type: "closed",
    },
    {
        id: 5,
        fio: "Azizov Karim Latipovich",
        talabaId: "#4542",
        payment: 12000000,
        status: "Davom etmoqda",
        phone: "+998994323434",
        password: "QAA324454",
        type: "student",
    },
    {
        id: 6,
        fio: "Azizov Karim Latipovich",
        talabaId: "#4542",
        payment: 0,
        status: "Talabgor",
        phone: "+998994323434",
        password: "QAA324454",
        type: "applicant",
    },
    {
        id: 7,
        fio: "Azizov Karim Latipovich",
        talabaId: "#4542",
        payment: 12000000,
        status: "Bitiruvchi",
        phone: "+998994323434",
        password: "QAA324454",
        type: "graduate",
    },
    {
        id: 8,
        fio: "Azizov Karim Latipovich",
        talabaId: "#4542",
        payment: 0,
        status: "Yopiq",
        phone: "+998994323434",
        password: "QAA324454",
        type: "closed",
    },
    {
        id: 9,
        fio: "Azizov Karim Latipovich",
        talabaId: "#4542",
        payment: 12000000,
        status: "Davom etmoqda",
        phone: "+998994323434",
        password: "QAA324454",
        type: "student",
    },
    {
        id: 10,
        fio: "Azizov Karim Latipovich",
        talabaId: "#4542",
        payment: 0,
        status: "Talabgor",
        phone: "+998994323434",
        password: "QAA324454",
        type: "applicant",
    },
    {
        id: 11,
        fio: "Azizov Karim Latipovich",
        talabaId: "#4542",
        payment: 12000000,
        status: "Bitiruvchi",
        phone: "+998994323434",
        password: "QAA324454",
        type: "graduate",
    },
    {
        id: 12,
        fio: "Azizov Karim Latipovich",
        talabaId: "#4542",
        payment: 0,
        status: "Yopiq",
        phone: "+998994323434",
        password: "QAA324454",
        type: "closed",
    },
    {
        id: 13,
        fio: "Azizov Karim Latipovich",
        talabaId: "#4542",
        payment: 12000000,
        status: "Davom etmoqda",
        phone: "+998994323434",
        password: "QAA324454",
        type: "student",
    },
    {
        id: 14,
        fio: "Azizov Karim Latipovich",
        talabaId: "#4542",
        payment: 0,
        status: "Talabgor",
        phone: "+998994323434",
        password: "QAA324454",
        type: "applicant",
    },
    {
        id: 15,
        fio: "Azizov Karim Latipovich",
        talabaId: "#4542",
        payment: 12000000,
        status: "Bitiruvchi",
        phone: "+998994323434",
        password: "QAA324454",
        type: "graduate",
    },
];

// Kurslar ma'lumotlari
const coursesData = [
    {
        id: 123243,
        studentId: 1,
        modulNomi: "Bugalteriya boshlang’ich",
        tolovVaqti: "23.12.2025",
        tolovSummasi: 2300000,
        tolovShakli: "Naqd",
        holat: "Davom etmoqda",
        edit: "edit"
    },
    {
        id: 243123,
        studentId: 1,
        modulNomi: "Bugalteriya Intermediate",
        tolovVaqti: "15.01.2026",
        tolovSummasi: 3500000,
        tolovShakli: "Karta",
        holat: "Yakunlangan",
        edit: "edit"
    },
    {
        id: 431232,
        studentId: 1,
        modulNomi: "Bugalteriya Advanced",
        tolovVaqti: "10.02.2026",
        tolovSummasi: 2800000  ,
        tolovShakli: "Naqd",
        holat: "Davom etmoqda",
        edit: "edit"
    }
];

export default function Student() {
    const [selectedStudent, setSelectedStudent] = useState(null);
    const navigate = useNavigate();
    // const location = useLocation();

    const [activeTab, setActiveTab] = useState(
        localStorage.getItem("studentActiveTab") || "all"
    );

    useEffect(() => {
        localStorage.setItem("studentActiveTab", activeTab);
    }, [activeTab]);

    const filteredData = activeTab === "all"
        ? usersData
        : usersData.filter((item) => item.type === activeTab);

    // Tanlangan o'quvchining kurslarini filtr qilish
    const studentCourses = selectedStudent
        ? coursesData.filter(course => course.studentId === selectedStudent.id)
        : [];

    // Status ranglarini aniqlash funksiyasi
    const getStatusColor = (status, payment) => {
        switch(status) {
            case "Davom etmoqda":
                return payment > 0 ? "green" : "orange";
            case "Talabgor":
                return "orange";
            case "Bitiruvchi":
                return "blue";
            case "Yopiq":
                return "red";
        }
    };

    // Kurs holati rangi
    const getCourseStatusColor = (status) => {
        switch(status) {
            case "Davom etmoqda":
                return "green";
            case "Yakunlangan":
                return "blue";
            case "Kutish":
                return "orange";
            default:
                return "black";
        }
    };
    // ✅ YANGI: O'quvchilar uchun columns konfiguratsiyasi
    const studentColumns = [
        {
            key: 'fio',
            title: 'F.I.SH',
            width: '35%',
            sortable: true,
            cellStyle: { cursor: "pointer", color: "black", textDecoration: "none" }
        },
        {
            key: 'talabaId',
            title: 'Talaba ID',
            width: '12%',
            sortable: true
        },
        {
            key: 'payment',
            title: "To'lov summasi",
            width: '21%',
            sortable: true,
            render: (value, row) => (
                <span style={{
                    color: row.status === "Yopiq" ? "red" : value > 0 ? "green" : "orange",
                    fontWeight: "bold"
                }}>
                    {value.toLocaleString()} so'm
                </span>
            )
        },
        {
            key: 'status',
            title: "O'quv jarayoni",
            width: '22%',
            sortable: true,
            render: (value, row) => (
                <span style={{
                    color: getStatusColor(value, row.payment),
                    fontWeight: "bold"
                }}>
                    {value}
                </span>
            )
        },
        {
            key: 'phone',
            title: 'Tel raqam',
            width: '15%'
        },
        {
            key: 'password',
            title: 'Parol',
            width: '10%'
        },
        {
            key: 'edit',
            title: 'Tahrirlash',
            width: '5%',
            render: (_, row) => (
                <div className="text-center">
                    <RiEditBoxFill
                        color="green"
                        cursor="pointer"
                        title="Tahrirlash"
                        onClick={(e) => {
                            e.stopPropagation(); // qator click bilan aralashmasligi uchun
                            navigate(`/admin/student/edit/${row.id}`, {
                                state: { fromTab: activeTab }
                            });
                        }}
                    />
                </div>
            )
        },
        {
            key: 'delete',
            title: "O'chirish",
            width: '5%',
            render: (_, row) => (
                <div className="text-center">
                    <BsTrashFill
                        color="black"
                        cursor="pointer"
                        title="O'chirish"
                        onClick={(e) => {
                            e.stopPropagation();
                            if (window.confirm(`"${row.fio}" ni o'chirishni xohlaysizmi?`)) {
                                console.log('Delete student:', row.id);
                            }
                        }}
                    />
                </div>
            )
        }

    ];

    // ✅ YANGI: O'quvchilar uchun actions
    const studentActions = [
        {
            icon: RiEditBoxFill,
            variant: 'link',
            title: 'Tahrirlash',
            onClick: (student) => navigate(`/admin/student/edit/${student.id}`, {
                state: { fromTab: activeTab }
            }),
            style: { padding: '2px 6px' },
            className: "p-0 border-0"
        },
        {
            icon: BsTrashFill,
            variant: 'link',
            title: "O'chirish",
            onClick: (student) => {
                if (window.confirm(`"${student.fio}" ni o'chirishni xohlaysizmi?`)) {
                    console.log('Delete student:', student.id);
                }
            },
            style: { padding: '2px 6px' },
            className: "p-0 border-0"
        }
    ];


    // ✅  Kurslar uchun columns konfiguratsiyasi
    const courseColumns = [
        {
            key: 'id',
            title: 'ID',
            width: '8%',
            sortable: true
        },
        {
            key: 'modulNomi',
            title: 'Modul nomi',
            width: '23%',
            sortable: true
        },
        {
            key: 'tolovVaqti',
            title: "To'lov vaqti",
            width: '15%',
            sortable: true
        },
        {
            key: 'tolovSummasi',
            title: "To'lov summasi",
            width: '20%',
            sortable: true,
            render: (value) => `${value.toLocaleString()}`
        },
        {
            key: 'tolovShakli',
            title: "To'lov shakli",
            width: '15%',
            sortable: true
        },
        {
            key: `holat`,
            title: `O'quv jarayoni`,
            width: '21%',
            sortable: true,
            render: (value) => (
                <span style={{
                    color: getCourseStatusColor(value),
                    fontWeight: "bold"
                }}>
                    {value}
                </span>
            )
        },

        {
            key: 'edit',
            title: <RiEditBoxFill/>,
            width: '5%',
            render: (_, row) => (
                <div className="text-center">
                    <RiEditBoxFill
                        color="green"
                        style={{ cursor: "pointer" }}
                        title="Tahrirlash"
                        onClick={() => navigate(`/admin/student/edit/${selectedStudent.id}`, {
                            state: { selectedCourse: row, student: selectedStudent, fromTab: activeTab }
                        })}
                    />
                </div>
            )
        },
        {
            key: 'delete',
            title: <BsTrashFill/>,
            width: '5%',
            render: (_, row) => (
                <div className="text-center">
                    <BsTrashFill
                        color="black"
                        cursor="pointer"
                        title="O'chirish"
                        onClick={(e) => {
                            e.stopPropagation();
                            if (window.confirm(`"${row.fio}" ni o'chirishni xohlaysizmi?`)) {
                                console.log('Delete student:', row.id);
                            }
                        }}
                    />
                </div>
            )
        }

    ];


    // ✅ YANGI: Kurslar uchun actions
    const courseActions = [
        {
            icon: RiEditBoxFill,
            variant: 'link',
            title: 'Tahrirlash',
            onClick: (course) => navigate(`/admin/student/edit/${selectedStudent.id}`, {
                state: {
                    selectedCourse: course,
                    student: selectedStudent,
                    fromTab: activeTab
                }
            }),
            style: { padding: '2px 6px' },
            className: "p-0 border-0"
        },
        {
            icon: BsTrashFill,
            variant: 'link',
            title: "O'chirish",
            onClick: (course) => {
                if (window.confirm(`"${course.modulNomi}" kursini o'chirishni xohlaysizmi?`)) {
                    console.log('Delete course:', course.id);
                }
            },
            style: { padding: '2px 6px' },
            className: "p-0 border-0"
        }
    ];
    const goToStudentEdit = () => {
        navigate("/admin/student/edit");
    };

    return (
        <>
            <TopBar />
            <TopBarActions addButtonText="O'quvchi qo'shish +"
                           buttonMarginBottom="43px"/>
            <Container fluid className={"students-cont"}>
                <div className="users-tabs mt-4 mb-3 d-flex" >
                    <Button
                        variant={activeTab === "all" ? "primary" : "outline-secondary"}
                        onClick={() => setActiveTab("all")}
                    >
                        O'quvchilar
                    </Button>

                    <Button
                        variant={activeTab === "applicant" ? "primary" : "outline-secondary"}
                        onClick={() => setActiveTab("applicant")}
                    >
                        Talabgorlar
                    </Button>

                    <Button
                        variant={activeTab === "student" ? "primary" : "outline-secondary"}
                        onClick={() => setActiveTab("student")}
                    >
                        To'lov qilganlar
                    </Button>

                    <Button
                        variant={activeTab === "graduate" ? "primary" : "outline-secondary"}
                        onClick={() => setActiveTab("graduate")}
                    >
                        Bitiruvchilar
                    </Button>
                </div>

                {!selectedStudent ? (
                    // ✅ O'quvchilar jadvali
                    <DynamicTable
                        data={filteredData}
                        columns={studentColumns}
                        pageSize={10}
                        searchable={false}
                        sortable={true}
                        pagination={true}
                        actions={studentActions}
                        onRowClick={(student) => {setSelectedStudent(student);}}
                        striped={true}
                        hover={true}
                        bordered={true}
                        responsive={true}
                        className="mb-4"
                        tableClassName="students-table"
                        headerClassName="students-table-header"
                        rowClassName="students-table-row"
                        cellClassName="students-table-cell"
                        actionCellClassName="text-center"
                        showPageInfo={true}
                    />
                ) : (
                    // ✅ Kurslar jadvali
                    <>
                        <FaArrowLeftLong
                            className="pred"
                            onClick={() => setSelectedStudent(null)}
                            style={{cursor: 'pointer', marginBottom: '15px'}}
                        />
                        <Card className="fio-card">
                            <span className="ms-3 fw-bold fio">
                               {selectedStudent.fio}
                            </span>
                        </Card>

                        <DynamicTable
                            data={studentCourses}
                            columns={courseColumns}
                            pageSize={5}
                            searchable={false} // ✅ Sizning search alohida bor
                            sortable={true}
                            pagination={true}
                            actions={courseActions}
                            striped={true}
                            hover={true}
                            bordered={true}
                            responsive={true}
                            tableClassName="info-table" // ✅ Sizning className
                            headerClassName="info-table-header"
                            rowClassName="info-table-row"
                            cellClassName="info-table-cell"
                            actionCellClassName="text-center" // ✅ Sizning style
                            showPageInfo={true}
                        />
                    </>
                )}
            </Container>
        </>
    );
}