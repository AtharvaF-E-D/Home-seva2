import aboutMain from "../assets/about-main.jpg";
import smallRoom2 from "../assets/small-room-2.jpg";

// Images
import smallRoom from "../assets/small-room.jpg";
import midRoom from "../assets/mid-room.jpg";
import rightRoom from "../assets/right-room.jpg";
import livingRoom from "../assets/living-room-about.jpg";

const About = () => {
  return (
    <>
      <div
        style={{ backgroundImage: `url(${aboutMain})` }}
        className="bg-cover bg-center bg-no-repeat min-h-[50vh] md:min-h-screen flex items-center justify-start px-5 sm:px-10 md:px-20"
      >
        {/* Overlay Card */}
        <div className="w-full max-w-md md:max-w-xl bg-[#D2CCC0E0] text-white p-6 sm:p-8 md:p-10 md:px-15 shadow-2xl">
          <h1 className="cormorant text-[22px] sm:text-[26px] md:text-[32px] leading-snug font-bold text-[#5D4A2D] mb-3 md:mb-4">
            Building Integrated Solutions <br />
            with Precision & Excellence
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-[#5D4A2DB2] mb-4 md:mb-6 leading-relaxed">
            Integrated, end-to-end solutions designed to create
            high-performance, future-ready environments for businesses across
            India.
          </p>
        </div>
      </div>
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
      <div className="bg-[#fff6e7]">
        <div className="flex items-center justify-between md:justify-around py-10 px-4 md:px-0 overflow-hidden">
          <img
            src={smallRoom}
            alt=""
            className="w-20 sm:w-24 md:w-38.5 h-32 sm:h-40 md:h-57 object-cover rotate-7 shrink-0"
          />

          <img
            src={midRoom}
            alt=""
            className="w-16 sm:w-20 md:w-32.75 h-24 sm:h-28 md:h-39.25 object-cover -rotate-8 shrink-0"
          />

          <img
            src={smallRoom}
            alt=""
            className="w-22 sm:w-28 md:w-43.5 h-28 sm:h-36 md:h-50 object-cover rotate-9 shrink-0"
          />

          <img
            src={rightRoom}
            alt=""
            className="w-14 sm:w-18 md:w-27.25 h-24 sm:h-30 md:h-38.75 object-cover rotate-12 md:rotate-15 shrink-0"
          />
        </div>
        <div className="py-12 md:py-20 max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center border-b-2 border-[#848484] px-5 md:px-0 gap-10 md:gap-0">
          {/* LEFT CONTENT */}
          <div className="max-w-sm text-center md:text-left">
            <h1 className="pb-6 md:pb-10 text-3xl md:text-5xl font-bold cormorant text-[#423625]">
              Our Approach
            </h1>

            {/* ITEM */}
            <div className="py-3 md:py-4">
              <span className="text-2xl md:text-4xl font-bold cormorant text-[#8D8271]">
                Integrated Execution
              </span>
              <br />
              <span className="text-[#8D8271] text-sm md:text-xl">
                From concept to completion, all services are delivered under one
                unified system.
              </span>
            </div>

            <div className="py-3 md:py-4">
              <span className="text-2xl md:text-4xl font-bold cormorant text-[#8D8271]">
                Client-Centric Solutions
              </span>
              <br />
              <span className="text-[#8D8271] text-sm md:text-xl">
                Tailored solutions aligned with specific business needs.
              </span>
            </div>

            <div className="py-3 md:py-4">
              <span className="text-2xl md:text-4xl font-bold cormorant text-[#8D8271]">
                Strong Supply Network
              </span>
              <br />
              <span className="text-[#8D8271] text-sm md:text-xl">
                Reliable sourcing with consistent quality standards.
              </span>
            </div>

            <div className="py-3 md:py-4">
              <span className="text-2xl md:text-4xl font-bold cormorant text-[#8D8271]">
                Future-Ready Design
              </span>
              <br />
              <span className="text-[#8D8271] text-sm md:text-xl">
                Solutions built for scalability and long-term performance.
              </span>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex flex-col items-center md:items-start">
            <img
              src={livingRoom}
              alt=""
              className="w-full max-w-[280px] sm:max-w-[340px] md:w-81.5 md:h-108 object-cover pb-5 md:pb-7"
            />

            <span className="tracking-widest p-2 border-b-2 border-[#8D8271] text-xs md:text-sm">
              INVESTMENT
            </span>
          </div>
        </div>
        <div
          style={{ backgroundImage: `url(${smallRoom2})` }}
          className="relative mt-10 bg-center bg-no-repeat bg-size-[100%_150%] min-h-[300px] md:h-104.25"
        >
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-[#9E815DD9] 
                  grid grid-cols-2 md:flex 
                  md:items-center md:justify-around 
                  gap-y-8 md:gap-0 px-4 md:px-0"
          >
            {/* ITEM */}
            <div className="flex flex-col justify-center items-center text-center">
              <span className="cormorant text-[40px] sm:text-[60px] md:text-[100px] text-white">
                28+
              </span>
              <span className="text-sm sm:text-lg md:text-3xl text-white/76">
                States Covered
              </span>
            </div>

            <div className="flex flex-col justify-center items-center text-center">
              <span className="cormorant text-[40px] sm:text-[60px] md:text-[100px] text-white">
                500+
              </span>
              <span className="text-sm sm:text-lg md:text-3xl text-white/76">
                Projects Delivered
              </span>
            </div>

            <div className="flex flex-col justify-center items-center text-center">
              <span className="cormorant text-[40px] sm:text-[60px] md:text-[100px] text-white">
                100+
              </span>
              <span className="text-sm sm:text-lg md:text-3xl text-white/76">
                Clients Served
              </span>
            </div>

            <div className="flex flex-col justify-center items-center text-center">
              <span className="cormorant text-[40px] sm:text-[60px] md:text-[100px] text-white">
                2016
              </span>
              <span className="text-sm sm:text-lg md:text-3xl text-white/76">
                Established
              </span>
            </div>
          </div>
        </div>
        <div className="bg-[#e6dccf] py-40 px-10 md:px-20">
          {/* Heading */}
          <h1
            className={`cormorant text-center text-[36px] text-[#4b3a2a] mb-20`}
          >
            Why Choose HomeSeva
          </h1>

          {/* Cards Wrapper */}
          <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-x-12 gap-y-12">
            {/* Card */}
            {[
              {
                title: "Pan-India Presence",
                desc: "Delivering across 28 states with consistent quality.",
              },
              {
                title: "Integrated Solutions",
                desc: "One partner for multiple business needs.",
              },
              {
                title: "Expert Team",
                desc: "Skilled professionals across architecture and execution.",
              },
              {
                title: "Reliable Network",
                desc: "Strong vendor and supply chain ecosystem.",
              },
              {
                title: "Proven Track Record",
                desc: "Trusted by corporates and institutions.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="w-98.5 h-58.5 border-2 border-[#CEA26B] flex flex-col items-center justify-center text-center px-4"
              >
                <h3 className={`cormorant text-[32px] text-[#8D8271] mb-2`}>
                  {item.title}
                </h3>
                <p className="text-xl text-[#8D8271] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
