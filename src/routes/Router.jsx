import { createBrowserRouter } from "react-router";
import Home from "../pages/Home/Home";
import MainLayout from "../layouts/MainLayout/MainLayout";
import AllToys from "../pages/AllToys/AllToys";
import ToyDetails from "../pages/ToyDetails/ToyDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
      { index: true, Component: Home },
      { path: "/toys", Component: AllToys },
      { path: "/toys/:id", 
        loader:()=>fetch('/toysData.json'),
        element: <ToyDetails></ToyDetails> },
    ],
  },
]);
