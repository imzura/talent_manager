import { Route, Routes } from "react-router-dom";
import Dashboard from "../features/dashboard/pages/Dashboard";
import DisciplinesPage from "../features/disciplines/pages/DisciplinesPage";
import EmployeesPage from "../features/employees/pages/EmployeesPage";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/disciplines" element={<DisciplinesPage />} />
      <Route path="/employees" element={<EmployeesPage />} />
    </Routes>
  );
};

export default AppRoutes;
