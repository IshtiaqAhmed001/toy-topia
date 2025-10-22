import { createBrowserRouter } from "react-router";
import Home from "../pages/Home/Home";
import MainLayout from "../layouts/MainLayout/MainLayout";
import ExploreToys from "../pages/ExploreToys/ExploreToys";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
        { index: true, Component: Home },
        { path: '/explore', Component: ExploreToys },

    ],
  },
]);
