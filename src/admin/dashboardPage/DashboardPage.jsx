import { Container, Row, Col, Card, Table, Image } from "react-bootstrap";
import { TopBar } from "../topBar/TopBar";
import { BsBarChartFill } from "react-icons/bs";
import { PiShoppingCartSimpleFill } from "react-icons/pi";
import { MdAttachMoney } from "react-icons/md";
import "@fontsource/inter";
import "./DashboardPage.css";
import Chart from "./chart/Chart";
export default function DashboardPage() {
  const statsData = [
    {
      icon: <BsBarChartFill className="icon icon1" />,
      number: "1,2K",
      label: "O’quvchilar",
    },
    {
      icon: <PiShoppingCartSimpleFill className="icon icon2" />,
      number: "54",
      label: "O’qituvchilar",
    },
    {
      icon: <Image src="/icon.png" className="icon icon3" />,
      number: "45K",
      label: "Daromad",
    },
    {
      icon: <MdAttachMoney className="icon icon4" />,
      number: "10K",
      label: "Kurslar",
    },
  ];

  const data = [
    {
      id: "#3453",
      fullname: "Alishe Zakirov Hakim o‘g‘li",
      date: "25/04/2025",
      status: "accepted",
    },
    {
      id: "#3453",
      fullname: "Alishe Zakirov Hakim o‘g‘li",
      date: "25/04/2025",
      status: "rejected",
    },
    {
      id: "#3453",
      fullname: "Alishe Zakirov Hakim o‘g‘li",
      date: "25/04/2025",
      status: "accepted",
    },
    {
      id: "#3453",
      fullname: "Alishe Zakirov Hakim o‘g‘li",
      date: "25/04/2025",
      status: "accepted",
    },
    {
      id: "#3453",
      fullname: "Alishe Zakirov Hakim o‘g‘li",
      date: "25/04/2025",
      status: "rejected",
    },
    {
      id: "#3453",
      fullname: "Alishe Zakirov Hakim o‘g‘li",
      date: "25/04/2025",
      status: "accepted",
    },
    {
      id: "#3453",
      fullname: "Alishe Zakirov Hakim o‘g‘li",
      date: "25/04/2025",
      status: "accepted",
    },
    {
      id: "#3453",
      fullname: "Alishe Zakirov Hakim o‘g‘li",
      date: "25/04/2025",
      status: "rejected",
    },
    {
      id: "#3453",
      fullname: "Alishe Zakirov Hakim o‘g‘li",
      date: "25/04/2025",
      status: "accepted",
    },
    {
      id: "#3453",
      fullname: "Alishe Zakirov Hakim o‘g‘li",
      date: "25/04/2025",
      status: "rejected",
    },
    {
      id: "#3453",
      fullname: "Alishe Zakirov Hakim o‘g‘li",
      date: "25/04/2025",
      status: "accepted",
    },
    {
      id: "#3453",
      fullname: "Alishe Zakirov Hakim o‘g‘li",
      date: "25/04/2025",
      status: "rejected",
    },
    {
      id: "#3453",
      fullname: "Alishe Zakirov Hakim o‘g‘li",
      date: "25/04/2025",
      status: "accepted",
    },
  ];
  const renderStatus = (status) => {
    const isAccepted = status === "accepted";

    return (
      <span
        className={
          isAccepted ? "text-success fw-semibold" : "text-danger fw-semibold"
        }
      >
        {isAccepted ? "Qabul qilindi" : "Bekor qilindi"}
      </span>
    );
  };
  return (
    <>
      <TopBar/>
      <Container>
        <Row>
          {statsData.map((stat, index) => (
            <Col key={index} md={3} sm={6}>
              <Card className="stat-card">
                <div className="d-flex">
                  <div className="icon-div">{stat.icon}</div>
                  <div className="d-grid gap-1 info align-items-center">
                    <p className="m-0 students-number">{stat.number}</p>
                    <p className="m-0 students">{stat.label}</p>
                  </div>
                </div>
              </Card>
            </Col>
          ))}
          <Col md={7}>
            <Card className="new-students">
              <p className="card-info">Yaqinda qo’shilgan o’quvchilar</p>
              <Table
                hover
                responsive
                className="align-middle newstudents-table"
              >
                <thead>
                  <tr>
                    <td>ID</td>
                    <td>O’quvchi</td>
                    <td>Sana</td>
                    <td>Holat</td>
                  </tr>
                </thead>
                <tbody>
                  {data.map((item, index) => (
                    <tr key={index}>
                      <td className="fw-semibold">{item.id}</td>
                      <td>{item.fullname}</td>
                      <td>{item.date}</td>
                      <td>{renderStatus(item.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card>
          </Col>
          <Col md={5} className={"diagram-col"}>
            <Chart />
          </Col>
        </Row>
      </Container>
    </>
  );
}
