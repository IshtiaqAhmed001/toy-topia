import { createBrowserRouter } from "react-router";
import Home from "../pages/Home/Home";
import MainLayout from "../layouts/MainLayout/MainLayout";
import AllToys from "../pages/AllToys/AllToys";
import ToyDetails from "../pages/ToyDetails/ToyDetails";
import AuthLayout from "../layouts/AuthLayout/AuthLayout";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import About from "../pages/About/About";
import PrivateRoute from "../providers/PrivateRoute";
import MyProfile from "../pages/MyProfile/MyProfile";
import Loading from "../components/Loading/Loading";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import ExclusiveOffers from "../pages/ExclusiveOffers/ExclusiveOffers";
import ForgotPassword from "../pages/ForgotPassword/ForgotPassword";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      { index: true, Component: Home },
      {
        path: "/toys",
        loader: () => fetch("/toysData.json"),
        hydrateFallbackElement: <Loading></Loading>,
        Component: AllToys,
      },
      { path: "/about", Component: About },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      { path: "/auth/login", Component: Login },
      { path: "/auth/register", Component: Register },
      { path: "/auth/resetPassword", Component: ForgotPassword },
      {
        path: "/auth/profile",
        errorElement: <ErrorPage></ErrorPage>,
        element: (
          <PrivateRoute>
            <MyProfile></MyProfile>
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: "/toys/:id",
    loader: () => fetch("/toysData.json"),
    hydrateFallbackElement: <Loading></Loading>,
    element: (
      <PrivateRoute>
        <ToyDetails></ToyDetails>
      </PrivateRoute>
    ),
  },
  {
    path: "/offers",
    errorElement:<ErrorPage></ErrorPage>,
    element: (
      <PrivateRoute>
        <ExclusiveOffers></ExclusiveOffers>
      </PrivateRoute>
    ),
  },
]);
