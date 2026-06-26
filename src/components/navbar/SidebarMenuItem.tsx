import { NavLink } from "react-router-dom";
import type { ReactNode } from "react";

interface SidebarMenuItemProps {
  icon: ReactNode;
  label: string;
  collapsed: boolean;
  to: string;
}

const SidebarMenuItem = ({
  icon,
  label,
  collapsed,
  to,
}: SidebarMenuItemProps) => {
  return (
    <li className="w-full">
      <NavLink
        to={to}
        title={collapsed ? label : ""}
        className={({ isActive }) => `
          w-full
          flex
          items-center
          ${collapsed ? "justify-center" : "gap-3"}
          px-2
          py-3
          rounded-xl
          transition-all
          duration-200

          ${
            isActive
              ? `
                bg-gradient-to-r
                from-[#0D5CD7]
                to-[#0A4CB5]
                border-r-4
                border-[#4DA3FF]
                shadow-lg
              `
              : `
                hover:bg-white/10
                hover:shadow-md
              `
          }
        `}
      >
        <span className="w-6 flex justify-center">
          {icon}
        </span>

        {!collapsed && (
          <span className="text-sm font-medium truncate">
            {label}
          </span>
        )}
      </NavLink>
    </li>
  );
};

export default SidebarMenuItem;