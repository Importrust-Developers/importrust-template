const TitleSection = ({ title, description }) => (
  <div className="grid gap-4">
    <div className="grid gap-1">
      <p className="text-xl font-medium text-white">{title}</p>
      {description && (
        <p className="text-sm font-normal text-[#959595]">{description}</p>
      )}
    </div>
  </div>
);

export default TitleSection;
