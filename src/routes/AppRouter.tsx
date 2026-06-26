import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import AdminLayout from "../layout/AdminLayout";

import { AdminRoutes } from "./AdminRoutes";

const AppRouter = () => {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<AdminLayout />}
        >
          {AdminRoutes}
        </Route>

      </Routes>

    </BrowserRouter>
  );
};

export default AppRouter;