import React from "react";
import Layout from '../src/Component/Layout'
import { BrowserRouter , RouterProvider } from "react-router-dom";
import '../src/style.css'
import '../src/darkStyle.css'
import WelcomePage from "./Pages/WelcomePage";
import AppRouter from './Component/AppRoutes.jsx'




const App = () => {
  return (<>
  <RouterProvider router={AppRouter} >
      <WelcomePage/>
  </RouterProvider>
  </>
  );
};

export default App;