import StatsCard from "../../../components/cards/StatsCard";
import InfoCards from "../components/InfoCard";
import { statsData } from "../data/StatsCardData";
import "../styles/Dashboard.css";

const Dashboard = () => {
  return (
    <div>

      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold">
            DASHBOARD
          </h1>

          <p className="text-slate-500">
            Resumen general del sistema ALToque
          </p>
        </div>

        <button className="border rounded-lg px-4 py-2">
          21 de mayo, 2025
        </button>
      </header>
      
      <section className="stats-container">
        {statsData.map((stat) => (
          <StatsCard
            key={stat.title}
            {...stat}
            icon={<stat.icon />}
          />
        ))}
      </section>

      <section className="grid grid-cols-5 gap-6">

        <div className="col-span-2">
          <InfoCards title="Incidencias por estado">
            ...
          </InfoCards>
        </div>

        <div className="col-span-3">
          <InfoCards title="Mapa de incidencias">
            ...
          </InfoCards>
        </div>

        <div className="col-span-2">
          <InfoCards title="Incidencias por categoría">
            ...
          </InfoCards>
        </div>

        <div className="col-span-3">
          <InfoCards title="Últimas incidencias registradas">
            ...
          </InfoCards>
        </div>

      </section>

    </div>
    
  );
};

export default Dashboard;