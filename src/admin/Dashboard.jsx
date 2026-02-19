import {Container, Row, Col} from "react-bootstrap";
import { Outlet } from 'react-router-dom';
import Sidebar from "./sidebar/Sidebar";
import "./Dashboard.css";

export default function Dashboard(){
    return <>
          <Container fluid>
                <Row>
                    <Col
                    xs={12}
                    md={3}
                    lg={2}
                    id="sidebar-wrapper"
                    className="p-0"
                    >
                    <Sidebar />
                    </Col>
                    <Col
                    xs={12}
                    md={9}
                    lg={10}
                    id="page-content-wrapper"
                    className="p-0"
                    >
                    <Outlet />
                    </Col>
                </Row>
          </Container>
    </>
} 