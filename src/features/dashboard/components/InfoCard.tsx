type InfoCard = {
  title: string;
  children?: React.ReactNode;
};

const InfoCards = ({ title, children }: InfoCard) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      <h2 className="text-2xl font-semibold mb-4">
        {title}
      </h2>
      {children}
    </div>
  );
};

export default InfoCards;