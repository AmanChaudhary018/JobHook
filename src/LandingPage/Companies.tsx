import Marquee from "react-fast-marquee";
import data from "../Data/Data"; // default import

const Companies = () => {
  const { companies } = data;
  return (
    <div className="mt-20 pb-5">
      <div className="text-4xl text-center font-semibold text-mine-shaft-100">
        Trusted by <span className="text-bright-sun-400">1000+</span> companies
      </div>
      <Marquee pauseOnHover className="mt-10">
        {companies.map((company: string, index: number) => (
          <div key={index} className="mx-8 px-2 py-1 hover:bg-mine-shaft-900 rounded-xl cursor-pointer">
            <img className="h-14" src={`/Companies/${company}.png`} alt={company} />
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default Companies;
