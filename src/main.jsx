import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "./Layout/MainLayout.jsx";
import Home from "./Components/Home/Home.jsx";
import Register from "./Pages/Register.jsx";
import Login from "./Pages/Login.jsx";
import AuthProvider from "./Provider/AuthProvider.jsx";
import ErrorPage from "./Pages/ErrorPage.jsx";
import AddTaskPage from "./Pages/AddTask/AddTaskPage.jsx";
import PrivateRoute from "./PrivateRoute/PrivateRoute.jsx";
import BrowseTasks from "./Pages/BrowseTasks/BrowseTask.jsx";
import TaskDetails from "./Pages/BrowseTasks/TaskDetails.jsx";
import BrowseDetailPage from "./Pages/BrowseTasks/BrowseDetailPage.jsx";
import MyPostedTasks from "./Pages/MyPostedPage/MyPostedTasks.jsx";
import MyPostedPage from "./Pages/MyPostedPage/MyPostedPage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/signup",
        Component: Register,
      },
      {
        path: "/login",
        Component: Login,
      },
    ],
  },
  {
    path: "/add-task",
    element: (
      <PrivateRoute>
        <AddTaskPage></AddTaskPage>
      </PrivateRoute>
    ),
    loader: () => fetch("/Tasks.json"),
  },
  {
    path: "/browse-tasks",
    Component: BrowseTasks,
    loader: () => fetch("/BrowseTask.json"),
  },

  {
    path: "/my-tasks",
    Component: MyPostedPage,
    loader: () =>
      fetch("https://freelance-task-site-server.vercel.app/tasks").then((res) =>
        res.json()
      ),
  },

  {
    path: "/browse-tasks/:id",
    element: (
      <PrivateRoute>
        <BrowseDetailPage></BrowseDetailPage>
      </PrivateRoute>
    ),
    loader: () => fetch("/BrowseTask.json"),
  },

  {
    path: "/*",
    Component: ErrorPage,
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
