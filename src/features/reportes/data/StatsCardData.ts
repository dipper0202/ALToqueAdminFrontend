import DescriptionIcon from "@mui/icons-material/Description";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";

export const statsData = [
  {
    title: "Total incidencias",
    value: 116,
    change: "100% del total",
    icon: DescriptionIcon,
    variant: "primary" as const,
  },
  {
    title: "Pendientes",
    value: 29,
    change: "25% del total",
    icon: WarningAmberIcon,
    variant: "danger" as const,
  },
  {
    title: "En proceso",
    value: 29,
    change: "25% del total",
    icon: AccessTimeIcon,
    variant: "warning" as const,
  },
  {
    title: "Resueltas",
    value: 58,
    change: "50% del total",
    icon: CheckCircleIcon,
    variant: "success" as const,
  },
  {
    title: "Rechazados",
    value: 0,
    change: "0% del total",
    icon: CancelOutlinedIcon,
    variant: "rejected" as const,
  },
];