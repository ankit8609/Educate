import React from "react";

import { createHashRouter } from "react-router-dom";
import StudentDashBoard from "../Component/Dashboards/StudentDashBoard.jsx";
import TeacherDashBoard from "../Component/Dashboards/TeacherDashBord.jsx";
import ParentDashBoard from "../Component/Dashboards/ParentDashboard.jsx";
import Layout from "./Layout.jsx";

const AppRouter = createHashRouter([
  {
    path: "/",
    element: <Layout />,
  },
  {
    path: "/StudentLandingPage",
    element: <StudentDashBoard />,
  },
  {
    path: "/TeacherLandingPage",
    element: <TeacherDashBoard />,
  },
  {
    path: "/ParentLandingPage",
    element: <ParentDashBoard />,
  },
]);

export default AppRouter;
