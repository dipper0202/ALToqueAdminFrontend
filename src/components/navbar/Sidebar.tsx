import logo from "../../assets/img/Municipalidad.png";
import SidebarMenuItem from "./SidebarMenuItem";
import { sidebarItems } from "../../components/navbar/sidebarItems";

interface SidebarProps {
  collapsed: boolean;
}

const Sidebar = ({ collapsed }: SidebarProps) => {

  const menuClass = "flex flex-col gap-2 w-full";

  return (
    <aside
      className={`
        fixed
        left-0
        top-0
        z-40

        bg-[#002654]
        text-white
        h-screen

        flex
        flex-col

        transition-all
        duration-300

        shadow-xl

        ${collapsed ? "w-20" : "w-[220px]"}
      `}
    >
      {/* LOGO */}
      <div className="px-4 py-3 border-b border-white/10">
        {!collapsed ? (
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Municipalidad"
              className="h-11 w-11 object-contain"
            />

            <h1 className="text-xl px-1 font-semibold">
              ALT<span className="text-[#2D8CFF]">oque</span>
            </h1>
          </div>
        ) : (
          <div className="flex justify-center">
            <img
              src={logo}
              alt="Municipalidad"
              className="h-10 w-10 object-contain"
            />
          </div>
        )}
      </div>

      {/* MENU */}
      <div className="flex-1 px-4 py-2 flex flex-col gap-3 overflow-y-auto">

        <ul className={menuClass}>
          {sidebarItems.dashboard.map((item) => {
            const Icon = item.icon;

            return (
              <SidebarMenuItem
                key={item.path}
                icon={<Icon fontSize="small" />}
                label={item.label}
                collapsed={collapsed}
                to={item.path}
              />
            );
          })}
        </ul>

        {/* GESTIÓN */}
        <div>
          {!collapsed && (
            <p
              className="
                text-slate-300
                text-xs
                uppercase
                tracking-widest
                font-semibold
                mb-3
                px-2
              "
            >
              Gestión
            </p>
          )}

          <ul className={menuClass}>
            {sidebarItems.gestion.map((item) => {
              const Icon = item.icon;

              return (
                <SidebarMenuItem
                  key={item.path}
                  icon={<Icon fontSize="small" />}
                  label={item.label}
                  collapsed={collapsed}
                  to={item.path}
                />
              );
            })}
          </ul>
        </div>

        {/* SEPARADOR */}
        <div className="border-t border-white/10" />

        {/* CONFIGURACIÓN */}
        <div>
          {!collapsed && (
            <p
              className="
                text-slate-300
                text-xs
                uppercase
                tracking-widest
                font-semibold
                mb-3
                px-2
              "
            >
              Configuración
            </p>
          )}

          <ul className={menuClass}>
            {sidebarItems.configuracion.map((item) => {
              const Icon = item.icon;

              return (
                <SidebarMenuItem
                  key={item.path}
                  icon={<Icon fontSize="small" />}
                  label={item.label}
                  collapsed={collapsed}
                  to={item.path}
                />
              );
            })}
          </ul>
        </div>
      </div>
      
    </aside>
  );
};

export default Sidebar;