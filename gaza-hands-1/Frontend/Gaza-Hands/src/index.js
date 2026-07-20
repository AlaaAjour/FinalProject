import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/home/Home";
import About_Us from "./pages/About_Us";
import Contact_Us from "./pages/Contact_Us";
import Signin from "./pages/SignIn";
import Signup from "./pages/SignUp";
import SupplierProfileRoute from "./pages/supplier/SupplierProfileRoute";
import SupplierProfile from "./pages/supplier/SupplierProfile";
import SupplierProducts from "./pages/supplier/SupplierProducts";
import SupplierOrders from "./pages/supplier/SupplierOrders";
import SupplierWallet from "./pages/supplier/SupplierWallet";
import ProductForm from "./pages/supplier/ProductForm";
import InstitutionProfileRoute from "./pages/institution/InstitutionProfileRoute";
import InstitutionProfile from "./pages/institution/InstitutionProfile";
import InstitutionOrders from "./pages/institution/InstitutionOrders";
import InstitutionWallet from "./pages/institution/InstitutionWallet";
import WorkerProfile from "./pages/worker/WorkerProfile";
import WorkerProfileRoute from "./pages/worker/WorkerProfileRoute";
import WorkerWallet from "./pages/worker/WorkerWallet";
import WorkerOrders from "./pages/worker/WorkerOrders";
import DonationPage from "./pages/donation/Donation_Page";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <h1>Not Found</h1>,
  },
  {
    path: "/About_Us",
    element: <About_Us />,
  },
  {
    path: "/Donation_page",
    element: <DonationPage />
  },

  {
    path: "/Contact_Us",
    element: <Contact_Us />,
  },

  {
    path: "/Signin",
    element: <Signin />,
  },

  {
    path: "/Signup",
    element: <Signup />,
  },

  {
    path: "/supplier/profile",
    element: <SupplierProfileRoute />,
  },

  {
    path: "/supplier/profile/edit",
    element: <SupplierProfile />,
  },

  {
    path: "/supplier/products",
    element: <SupplierProducts />,
  },

  {
    path: "/supplier/orders",
    element: <SupplierOrders />,
  },

  {
    path: "/supplier/wallet",
    element: <SupplierWallet />,
  },

  {
    path: "/supplier/products/new",
    element: <ProductForm />,
  },

  {
    path: "/supplier/products/edit/:id",
    element: <ProductForm />,
  },

  {
    path: "/institution/profile",
    element: <InstitutionProfileRoute />,
  },

  {
    path: "/institution/profile/edit",
    element: <InstitutionProfile />,
  },

  {
    path: "/institution/orders",
    element: <InstitutionOrders />,
  },

  {
    path: "/institution/wallet",
    element: <InstitutionWallet />,
  },
  {
    path: "/worker/profile",
    element: <WorkerProfileRoute />
  },
  {
    path: "/worker/profile/edit",
    element: <WorkerProfile />
  },
  {
    path: "/worker/wallet",
    element: <WorkerWallet />,
  },
  {
    path: "/worker/orders",
    element: <WorkerOrders />
  }
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>,
);
