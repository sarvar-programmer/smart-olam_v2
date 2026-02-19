import { Routes, Route } from "react-router-dom";
import Home from "./components/home/Home";
import Courses from "./components/courses/Courses";
import Login from "./components/login/Login";
import SignUp from "./components/signUp/SignUp";
import Payment from "./components/payment/Payment";
import Profile from "./components/profile/Profile";
import Course2 from "./components/profile/my_courses/course-2/Courses-2";
import ProfileV from "./components/profile/videos/Profile";

import Dashboard from "./admin/Dashboard";
import DashboardPage from "./admin/dashboardPage/DashboardPage";
import CoursePage from "./admin/coursePage/CoursePage";
import Student from "./admin/student/Student";
import PaymentAdmin from "./admin/payment_admin/PaymentAdmin";
import Reports from "./admin/report/Reports";
import Groups from "./admin/group/Groups";
import Teacher from "./admin/teacher/Teacher";
import AdminSetting from "./admin/admin_setting/AdminSetting";
import StudentEdit from "./admin/student/studentEdit/StudentEdit";
import CourseEdit from "./admin/coursePage/courseEdit/CourseEdit";
import ModulEdit from "./admin/coursePage/modulEdit/ModulEdit";
import ModullAdd from "./admin/coursePage/modulAdd/ModullAdd";
import LessonEdit from "./admin/coursePage/lessonEdit/LessonEdit";
import LessonAdd from "./admin/coursePage/lessonAdd/LessonAdd";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses/:id?" element={<Courses />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/course-2" element={<Course2 />} />
        <Route path="/videos-profile" element={<ProfileV />} />

        <Route path="/admin" element={<Dashboard />}>
          <Route index element={<DashboardPage />} />
          <Route path="/admin/courses" element={<CoursePage />} />
          <Route path="/admin/students" element={<Student />} />
          <Route path="/admin/payment" element={<PaymentAdmin />} />
          <Route path="/admin/report" element={<Reports />} />
          <Route path="/admin/group" element={<Groups />} />
          <Route path="/admin/teacher" element={<Teacher />} />
          <Route path="/admin/setting" element={<AdminSetting />} />
          <Route path="/admin/student/edit/:id?" element={<StudentEdit />} />
          <Route path="/admin/student/edit" element={<StudentEdit />} />
          <Route
            path="/admin/coursePage/courseEdit/:id?"
            element={<CourseEdit />}
          />
          <Route
            path="/admin/coursePage/modulEdit/:id?"
            element={<ModulEdit />}
          />
          <Route
            path="/admin/coursePage/modulAdd/:id?"
            element={<ModullAdd />}
          />
          <Route
            path="/admin/coursePage/lessonEdit/:id?"
            element={<LessonEdit />}
          />
          <Route
            path="/admin/coursePage/lessonAdd/:id?"
            element={<LessonAdd />}
          />
        </Route>
      </Routes>
    </>
  );
}
