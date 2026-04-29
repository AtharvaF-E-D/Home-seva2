import { useLocation } from "react-router-dom";
import aboutMain from "../assets/about-main.jpg";
import SubCategorySection from "../components/SubCategorySection";

const SubCategories = () => {
  const location = useLocation();
  const data = location.state;
  console.log(data);
  return (
    <>
      <div
        style={{ backgroundImage: `url(${aboutMain})` }}
        className="bg-cover bg-center bg-no-repeat min-h-[50vh] md:min-h-[85vh] flex items-center justify-start px-5 sm:px-10 md:px-20 lg:px-40"
      >
        {/* Overlay Card */}
        <div className="w-full max-w-md md:max-w-3xl bg-[#D2CCC0E0] p-6 sm:p-8 md:p-10 md:px-15 shadow-2xl">
          <h1 className="cormorant text-[22px] sm:text-[26px] md:text-[32px] font-bold text-[#5D4A2D] mb-2 md:mb-4 leading-snug">
            {data.title}
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-[#5D4A2DB2] leading-relaxed">
            {data.desc}
          </p>
        </div>
      </div>
      {/* STRIP */}
      <div className="bg-[#212121] py-5 text-white aboreto overflow-hidden">
        {/* Mobile Marquee */}
        <div className="md:hidden overflow-hidden">
          <div className="flex w-max animate-marquee gap-10 px-4">
            {[
              "LUXURY",
              "CRAFTSMANSHIP",
              "ELEGANCE",
              "OPULENCE",
              "MAJESTIC",
            ].map((item, i) => (
              <span key={i} className="text-lg whitespace-nowrap">
                {item}
              </span>
            ))}

            {/* duplicate for smooth infinite scroll */}
            {[
              "LUXURY",
              "CRAFTSMANSHIP",
              "ELEGANCE",
              "OPULENCE",
              "MAJESTIC",
            ].map((item, i) => (
              <span key={`dup-${i}`} className="text-lg whitespace-nowrap">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Desktop (unchanged) */}
        <div className="hidden md:flex justify-around">
          <span className="text-2xl">LUXURY</span>
          <span className="text-2xl">CRAFTSMANSHIP</span>
          <span className="text-2xl">ELEGANCE</span>
          <span className="text-2xl">OPULENCE</span>
          <span className="text-2xl">MAJESTIC</span>
        </div>
      </div>
      <div className="py-15 px-10 bg-[#fff6e7]">
        <SubCategorySection data={data.categories} />
      </div>
    </>
  );
};

export default SubCategories;
