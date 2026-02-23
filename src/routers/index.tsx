import { Routes, Route } from "react-router-dom";

import SignIn from "../pages/sign-in";
import Dashboard from "../pages/dashboard";
import Customers from "../pages/dashboard/customers";
import { DashboardLayout } from "../components/templates/DashboardLayout";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<SignIn />} />
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/customers" element={<Customers />} />
      </Route>
    </Routes>
  );
}
