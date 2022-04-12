import AdminLogin from "../pages/admin-panel/AdminLogin";
import AdminDashboard from "../pages/admin-panel/AdminDashboard";
import DisplayAllCategory from "../pages/admin-panel/DisplayAllCategories";

export const adminRoutes = [
  {
    strict: true,
    exact: true,
    component: AdminLogin,
    path: "/admin/login",
    title: "Admin Login",
    name: "adminLogin",
  },
  {
    strict: true,
    exact: true,
    component: AdminDashboard,
    path: "/admin/dashboard",
    title: "Admin Dashboard",
    name: "adminDashboard",
  },
  {
    strict: true,
    exact: true,
    component: DisplayAllCategory,
    path: "/admin/dashboard/categories",
    title: "Categories",
    name: "categories",
  },
];
