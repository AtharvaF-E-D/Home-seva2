import { servicesData } from "../data/data";
import aboutMain from "../assets/about-main.jpg";
import { useNavigate } from "react-router-dom";

const Business = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* HERO */}
      <div
        style={{ backgroundImage: `url(${aboutMain})` }}
        className="bg-cover bg-center bg-no-repeat min-h-[50vh] md:min-h-[85vh] flex items-center justify-start px-5 sm:px-10 md:px-20 lg:px-40"
      >
        {/* Overlay Card */}
        <div className="w-full max-w-md md:max-w-3xl bg-[#D2CCC0E0] p-6 sm:p-8 md:p-10 md:px-15 shadow-2xl">
          <h1 className="cormorant text-[22px] sm:text-[26px] md:text-[32px] leading-snug font-bold text-[#5D4A2D] mb-3 md:mb-4">
            Integrated Solutions Across Industries
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-[#5D4A2DB2] leading-relaxed">
            From infrastructure development to hospitality services, Homeseva
            delivers end-to-end solutions tailored for modern business
            environments.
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

      {/* SERVICES */}
      <div className="bg-[#fff6e7] py-20">
        <div className="max-w-7xl mx-auto px-10 space-y-24">
          {servicesData.map((item, index) => {
            const isReverse = index % 2 !== 0;

            return (
              <div
                key={index}
                className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
              >
                {/* IMAGE */}
                <div
                  className={`flex justify-center ${
                    isReverse ? "order-1 md:order-2" : ""
                  }`}
                >
                  <div className="bg-black relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-110 h-118.75 object-cover border-4 border-[#C89B5E]"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent"></div>
                    <p className="absolute bottom-3 left-0 text-white text-lg text-center w-full py-4">
                      {item.caption}
                    </p>
                  </div>
                </div>

                {/* CONTENT */}
                <div className={`${isReverse ? "order-2 md:order-1" : ""}`}>
                  <h2 className={`text-[36px] text-[#5D4A2D] mb-4 cormorant`}>
                    {item.title}
                  </h2>

                  <p className="text-[#574D3D] mb-6 text-lg leading-relaxed">
                    {item.description}
                  </p>

                  <h3 className={`text-[28px] text-[#5D4A2D] mb-4 cormorant`}>
                    Services:
                  </h3>

                  <ul className="list-disc pl-5 text-[#574D3D] space-y-1 mb-6">
                    {item.services.map((service, i) => (
                      <li key={i}>{service}</li>
                    ))}
                  </ul>

                  {/* ✅ FIXED NAVIGATION */}
                  <button
                    onClick={() => navigate("/categories", { state: item })}
                    className="border border-[#18629F] text-[#18629F] px-6 py-2 hover:bg-[#18629F] hover:text-white transition"
                  >
                    Explore →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Business;
