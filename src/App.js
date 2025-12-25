import React from "react";

import "./App.css";
import Home from "./components/Home";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Settings from "./components/Settings";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/signup",
      element: <Signup />,
    },
    {
      path: "/login",
      element: <Login />
    },
    {
      path: "/settings",
      element: <Settings />
    },
    
  ]);

  return <div className="app-bg">
      <div className="app-container">
        <RouterProvider router={router} />
      </div>
    </div>
}

export default App;
