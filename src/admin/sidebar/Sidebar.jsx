import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Nav } from 'react-bootstrap';
import "./Sidebar.css";

import Image from 'react-bootstrap/Image';

const Sidebar = () => {
  const location = useLocation(); // Joriy sahifani bilish uchun
  const navigate = useNavigate(); // Navigatsiya uchun

  return (
    <div className="sidebar_admin h-100 p-3 bg-light">
      <div className="d-flex mb-2">
          <img src="/logo.jpg" alt="logo" className="logo_admin" />
          <h4 className="ms-3 text-white mt-3">Smart <br></br> Olam</h4>
      </div>
      <Nav className="flex-column">
        <Nav.Link
        as={Link}
        to="/admin"
        active={location.pathname === '/admin'? 'active' : ''}
        className="d-flex align-items-center gap-2 sidebar_custom"
        >
          <Image
          src="/dashboard.png"
          width={20}
          height={20}
          alt="Dashboard"
          />
          Dashboard
        </Nav.Link>

        <Nav.Link
        as={Link}
        to="/admin/students"
        active={location.pathname === '/admin/students'? 'active' : ''}
        className="d-flex align-items-center gap-2 sidebar_custom"
        >
          <Image
          src="/student.png"
          width={20}
          height={20}
          alt="O'quvchilar"
          />
          O'quvchilar
        </Nav.Link>

        <Nav.Link
        as={Link}
        to="/admin/courses"
        active={location.pathname === '/admin/courses'? 'active' : ''}
        className="d-flex align-items-center gap-2 sidebar_custom"
        >
          <Image
          src="/courses.png"
          width={20}
          height={20}
          alt="Kurslar"
          />
          Kurslar
        </Nav.Link>

        <Nav.Link
        as={Link}
        to="/admin/payment"
        active={location.pathname === '/admin/payment'? 'active' : ''}
        className="d-flex align-items-center gap-2 sidebar_custom"
        >
          <Image
          src="/payment.png"
          width={20}
          height={20}
          alt="To'lovlar"
          />
          To'lovlar
        </Nav.Link>

        <Nav.Link
        as={Link}
        to="/admin/report"
        active={location.pathname === '/admin/report'? 'active' : ''}
        className="d-flex align-items-center gap-2 sidebar_custom"
        >
          <Image
          src="/report.png"
          width={20}
          height={20}
          alt="Hisobotlar"
          />
          Hisobotlar
        </Nav.Link>

        <Nav.Link
        as={Link}
        to="/admin/group"
        active={location.pathname === '/admin/group'? 'active' : ''}
        className="d-flex align-items-center gap-2 sidebar_custom"
        >
          <Image
          src="/group.png"
          width={20}
          height={20}
          alt="Guruhlar"
          />
          Guruhlar
        </Nav.Link>

        <Nav.Link
        as={Link}
        to="/admin/teacher"
        active={location.pathname === '/admin/teacher'? 'active' : ''}
        className="d-flex align-items-center gap-2 sidebar_custom"
        >
          <Image
          src="/teacher.png"
          width={20}
          height={20}
          alt="O'qituvchilar"
          />
          O'qituvchilar
        </Nav.Link>

        <Nav.Link
        as={Link}
        to="/admin/setting"
        active={location.pathname === '/admin/setting'? 'active' : ''}
        className="d-flex align-items-center gap-2 sidebar_custom"
        >
          <Image
          src="/settings.png"
          width={20}
          height={20}
          alt="Sozlamalar"
          />
          Sozlamalar
        </Nav.Link>
      </Nav>
    </div>
  );
};

export default Sidebar;
