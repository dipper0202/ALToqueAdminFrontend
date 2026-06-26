import { ROUTES } from "../../routes/routes";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import AssignmentTurnedInOutlinedIcon from "@mui/icons-material/AssignmentTurnedInOutlined";
import RoomOutlinedIcon from "@mui/icons-material/RoomOutlined";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";

export const sidebarItems = {
    dashboard: [
        {
            label: "Dashboard",
            path: ROUTES.DASHBOARD,
            icon: HomeOutlinedIcon,
        }
    ],

    gestion: [
        {
            label: "Reportes",
            path: ROUTES.REPORTES,
            icon: AssignmentTurnedInOutlinedIcon,
        },
        {
            label: "Mapa de incidencias",
            path: ROUTES.MAPA,
            icon: RoomOutlinedIcon,
        },
        {
            label: "Evidencias",
            path: ROUTES.EVIDENCIAS,
            icon: ImageOutlinedIcon,
        },
    ],

    configuracion: [
        {
            label: "Categorías",
            path: ROUTES.CATEGORIAS,
            icon: LayersOutlinedIcon,
        },
        {
            label: "Configuración",
            path: ROUTES.CONFIGURACION,
            icon: SettingsOutlinedIcon,
        },
    ],
};