import { Outlet } from "react-router-dom";
import { useState } from "react";
import Sidebar from "../components/navbar/Sidebar";
import Header from "../components/header/Header";

const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100">

      <Sidebar collapsed={collapsed} />

      <div
        className={`
          transition-all
          duration-300
          ${collapsed ? "ml-20" : "ml-[220px]"}
        `}
      >
        <Header
          onToggleSidebar={() =>
            setCollapsed(!collapsed)
          }
        />

        <main className="p-8 bg-gray-50 min-h-[calc(100vh-80px)]">
          <Outlet />
        </main>

      </div>

    </div>
  );
};

export default AdminLayout;