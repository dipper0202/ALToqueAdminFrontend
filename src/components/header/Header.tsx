import MenuIcon from "@mui/icons-material/Menu";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

interface HeaderProps {
  onToggleSidebar: () => void;
}

const Header = ({ onToggleSidebar }: HeaderProps) => {
  return (
    <header
      className="
        sticky
        top-0
        z-30
        h-16
        bg-white
        border-b
        border-gray-200
        px-6
        flex
        items-center
        justify-between
        shadow-sm
      "
    >
      {/* MENU */}
      <button
        onClick={onToggleSidebar}
        className="
          w-10
          h-10
          flex
          items-center
          justify-center
          rounded-xl
          transition-all
          duration-200
          hover:bg-gray-100
        "
      >
        <MenuIcon />
      </button>

      {/* DERECHA */}
      <div className="flex items-center gap-4">

        {/* NOTIFICACIONES */}
        <button
          className="
            relative
            w-10
            h-10
            flex
            items-center
            justify-center
            rounded-xl
            transition-all
            duration-200
            hover:bg-gray-100
          "
        >
          <NotificationsNoneIcon />

          {/* Indicador */}
          <span
            className="
              absolute
              top-2
              right-2
              w-2.5
              h-2.5
              bg-red-500
              rounded-full
            "
          />
        </button>

        {/* PERFIL */}
        <button
          className="
            flex
            items-center
            gap-3
            px-3
            py-2
            rounded-xl
            transition-all
            duration-200
            hover:bg-gray-100
          "
        >
          {/* Avatar */}
          <div
            className="
              w-9
              h-9
              rounded-full
              bg-[#002654]
              text-white
              flex
              items-center
              justify-center
              font-semibold
            "
          >
            JD
          </div>

          {/* Datos */}
          <div className="hidden sm:block text-left">
            <p className="text-sm font-semibold text-gray-800">
              Juan Diego
            </p>

            <p className="text-xs text-gray-500">
              Administrador
            </p>
          </div>

          <KeyboardArrowDownIcon
            className="hidden sm:block text-gray-500"
            fontSize="small"
          />
        </button>
      </div>
    </header>
  );
};

export default Header;