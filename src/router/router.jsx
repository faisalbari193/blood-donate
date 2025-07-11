import { createBrowserRouter } from "react-router";
import RootLayouts from "../Layouts/RootLayouts";
import Home from "../pages/Home";
import RegisterForm from "../pages/RegisterForm";
import LoginForm from "../pages/LoginForm";
import BlogPage from "../pages/BlogPage";
import BlogDetails from "../pages/BlogDetails";
import DashboardLayout from "../Layouts/DashboardLayout";
import PrivateRoute from "./routes/PrivateRoutes";
import ProfilePage from "../pages/DashBoard/ProfilePage";
import CreateDonationRequest from "../pages/DashBoard/CreateDonationRequest";
import MyDonationRequests from "../pages/DashBoard/MyDonationRequests";
import DonationDetails from "../pages/DashBoard/DonationDetails";
import PublicDonations from "../pages/PublicDonations";
import SearchDonors from "../pages/SearchDonors";
import EditDonationRequest from "../pages/DashBoard/EditDonationRequest";
import AllUsers from "../pages/DashBoard/AllUsers";
import AdminRoute from "./routes/AdminRoute";
import AddBlog from "../pages/DashBoard/AddBlog";
import ContentManagement from "../pages/DashBoard/ContentManagement";
import AllBloodDonationRequests from "../pages/DashBoard/AllBloodDonationRequests";
import FundingPage from "../pages/DashBoard/FundingPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayouts,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/search-donors",
        Component: SearchDonors,
      },
      {
        path: "/donations",
        Component: PublicDonations,
      },
      {
        path: "/blogs",
        Component: BlogPage,
      },
      {
        path: "/blog/:id",
        Component: BlogDetails,
      },
      {
        path: "/register",
        Component: RegisterForm,
      },
      {
        path: "/login",
        Component: LoginForm,
      },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      {
        path: "profile",
        Component: ProfilePage,
      },
      {
        path: "create-donation-request",
        Component: CreateDonationRequest,
      },
      {
        path: "my-donation-requests",
        Component: MyDonationRequests,
      },
      {
        path: "fund",
        element: (
          <PrivateRoute>
            <FundingPage />
          </PrivateRoute>
        ),
      },
      {
        path: "donation/:id",
        element: (
          <PrivateRoute>
            <DonationDetails />
          </PrivateRoute>
        ),
      },
      {
        path: "edit-donation/:id",
        element: (
          <PrivateRoute>
            <EditDonationRequest />
          </PrivateRoute>
        ),
      },
      {
        path: "all-user",
        element: (
          <AdminRoute>
            <AllUsers />
          </AdminRoute>
        ),
      },
      {
        path: "content-management",
        element: (
          <AdminRoute>
            <ContentManagement />
          </AdminRoute>
        ),
      },
      {
        path: "content-management/add-blog",
        element: (
          <AdminRoute>
            <AddBlog />
          </AdminRoute>
        ),
      },
      {
        path: "all-blood-donation-request",
        element: (
          <AdminRoute>
            <AllBloodDonationRequests />
          </AdminRoute>
        ),
      },
    ],
  },
]);
