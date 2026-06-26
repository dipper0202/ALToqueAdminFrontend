import "./StatsCard.css";

interface StatsCardProps {
  title: string;
  value: number;
  change: string;
  icon: React.ReactNode;
  variant:
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "rejected";
}

const StatsCard = ({
  title,
  value,
  change,
  icon,
  variant,
}: StatsCardProps) => {
  return (
    <div className={`stats-card ${variant}`}>
      <div className="stats-card__icon">
        {icon}
      </div>

      <div className="stats-card__content">
        <h4 className="stats-card__title">{title}</h4>

        <h2 className="stats-card__value">
          {value}
        </h2>

        <span className="stats-card__change">
          {change}
        </span>
      </div>
    </div>
  );
};

export default StatsCard;