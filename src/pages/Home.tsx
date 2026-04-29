import { ArrowRight } from "lucide-react";

// Hero + sections
import mainBg from "../assets/mainbg.png";
import homeBg2 from "../assets/homebg2.jpg";
import homeLogo from "../assets/homeLogo.png";

// Latest offerings
import latest2 from "../assets/latest2.jpg";
import latest3 from "../assets/latest3.jpg";

// Clients logos
import ihcl from "../assets/compLogo/ihcl.png";
import radisson from "../assets/compLogo/radisson.png";
import conrad from "../assets/compLogo/conrad.png";
import sheraton from "../assets/compLogo/sheraton.png";
import westin from "../assets/compLogo/westin.png";
import hyatt from "../assets/compLogo/Hyatt.png";
import hilton from "../assets/compLogo/hilton.png";
import taj from "../assets/compLogo/taj.jpg";
import iss from "../assets/compLogo/iss.png";
import cbre from "../assets/compLogo/cbre.png";
import lemeredian from "../assets/compLogo/lemeredian.png";
import swastik from "../assets/compLogo/swastik.png";
import jll from "../assets/compLogo/jll.png";
import compass from "../assets/compLogo/compass.png";
import tataCom from "../assets/compLogo/tataCom.png";
import citi from "../assets/compLogo/citi.png";

// Supply section
import chinaware from "../assets/Chinaware.jpg";
import cutlery from "../assets/cutlery.jpg";
import glassware from "../assets/glassware.jpg";
import furniture from "../assets/furniture.jpg";
import kitchenEquip from "../assets/kitchenEquip.jpg";

// Gallery
import cup from "../assets/cup.jpg";
import plate from "../assets/plate.jpg";
import plateSet from "../assets/plate-set.jpg";

// Vision/Mission
import smallRoom from "../assets/small-room.jpg";
import midRoom from "../assets/mid-room.jpg";
import rightRoom from "../assets/right-room.jpg";

const Home = () => {
  return (
    <>
      <div
        style={{ backgroundImage: `url(${mainBg})` }}
        className="relative min-h-[50vh] md:min-h-screen bg-cover bg-center bg-no-repeat flex items-center 
             justify-center md:justify-end px-4 sm:px-6 md:px-20"
      >
        {/* Overlay Card */}
        <div
          className="w-full max-w-md sm:max-w-lg md:max-w-xl 
                  bg-[#6b4f2bc7] text-white 
                  p-6 sm:p-8 md:p-10 md:px-20 shadow-2xl"
        >
          <h1 className="text-xl sm:text-2xl md:text-3xl leading-snug font-serif mb-4 cormorant">
            Building Excellence Across <br />
            Infrastructure, Hygiene & Hospitality
          </h1>

          <p className="text-xs sm:text-sm text-gray-200 mb-6 leading-relaxed">
            Integrated, end-to-end solutions designed to create
            high-performance, future-ready environments for businesses across
            India.
          </p>

          <button
            className="w-full sm:w-auto bg-[#1f5f95] hover:bg-[#174c78] 
                       transition px-6 py-3 text-sm font-medium"
          >
            Explore Our Businesses
          </button>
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
      <div className="bg-[#9E815D] py-16 md:py-30">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center px-4 sm:px-6 md:px-0">
          {/* Left Image */}
          <div className="border-2 border-[#D5AD7A] p-1 relative w-[85%] md:w-auto">
            <img
              src={homeBg2}
              alt="about"
              className="w-full h-75 sm:h-100 md:w-200 md:h-130 object-cover"
            />
            <img
              src={homeLogo}
              alt=""
              className="absolute top-6 left-6 md:top-10 md:left-10 opacity-40 w-20 md:w-auto"
            />
          </div>

          {/* Right Content */}
          <div className="text-white md:pr-20 w-full">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6 text-[#3e2f1c] cormorant">
              About Homeseva
            </h2>

            <p className="text-base sm:text-lg md:text-[28px] font-extralight leading-relaxed text-[#f3e9dc] mb-6 md:mb-8">
              Homeseva is a distinguished multi-vertical solutions provider
              delivering excellence across prefabricated construction, food
              safety, hygiene, hospitality setup, and supply services.
              Established in 2016, we have successfully executed projects across
              28 states serving government, corporate, and hospitality sectors
              with precision and reliability.
            </p>

            <button className="border border-[#e6d3b3] px-6 py-3 text-[#f3e9dc] hover:bg-white hover:text-[#9E815D] transition w-full sm:w-auto">
              Read More →
            </button>
          </div>
        </div>
      </div>
      <div className="bg-[#fff6e7] py-20">
        <p className="text-center text-2xl text-[#5D4A2D69]">EXPLORE</p>
        <h1
          className={`cormorant text-center text-[40px] font-bold text-[#5D4A2D] pb-15`}
        >
          Our Latest Offerings
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:space-x-8 px-4 md:px-8">
          {/* Card 1 */}
          <div className="border-[#CEA26B] border-[6px] bg-black relative overflow-hidden">
            <img
              src={homeBg2}
              alt=""
              className="h-64 sm:h-80 md:h-118.75 w-full object-cover"
            />

            <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent"></div>

            <div className="absolute bottom-4 w-full text-center text-white px-2">
              <p className="text-sm sm:text-base md:text-lg">
                Prefab Construction
              </p>
              <p className="text-sm sm:text-base md:text-lg">Solutions</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="border-[#CEA26B] border-[6px] bg-black relative overflow-hidden">
            <img
              src={latest2}
              alt=""
              className="h-64 sm:h-80 md:h-118.75 w-full object-cover"
            />

            <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent"></div>

            <div className="absolute bottom-4 w-full text-center text-white px-2">
              <p className="text-sm sm:text-base md:text-lg">
                Food Safety, Hygiene
              </p>
              <p className="text-sm sm:text-base md:text-lg">
                & Sanitation Solutions
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="border-[#CEA26B] border-[6px] bg-black relative overflow-hidden">
            <img
              src={latest3}
              alt=""
              className="h-64 sm:h-80 md:h-118.75 w-full object-cover"
            />

            <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent"></div>

            <div className="absolute bottom-4 w-full text-center text-white px-2">
              <p className="text-sm sm:text-base md:text-lg">
                Premium Hospitality &
              </p>
              <p className="text-sm sm:text-base md:text-lg">
                Commercial Setup Solutions
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="border-[#CEA26B] border-[6px] bg-black relative overflow-hidden">
            <img
              src={homeBg2}
              alt=""
              className="h-64 sm:h-80 md:h-118.75 w-full object-cover"
            />

            <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent"></div>

            <div className="absolute bottom-4 w-full text-center font-light text-white px-2">
              <p className="text-sm sm:text-base md:text-lg">
                Integrated Hospitality
              </p>
              <p className="text-sm sm:text-base md:text-lg">
                Supply Solutions
              </p>
            </div>
          </div>
        </div>

        <div className="py-10 px-5 md:px-15 flex flex-col md:flex-row">
          {/* LEFT CONTENT */}
          <div className="w-full md:w-1/4 mt-10 md:mt-0">
            <p className="text-xl md:text-2xl text-[#5D4A2D69] mb-3">CLIENTS</p>

            <h1 className="cormorant leading-tight md:leading-16 text-[40px] md:text-[64px] font-bold text-[#5D4A2D] pb-2">
              Trusted <br /> by <br /> Industry Leaders
            </h1>

            <p className="text-[#8D8271] text-base md:text-xl">
              Homeseva proudly serves leading hospitality brands, corporate
              enterprises, and government institutions across India. Our
              commitment to quality, innovation, and seamless execution has
              helped us build long-term partnerships with some of the most
              respected names in the industry.
            </p>

            <button className="bg-[#1f5f95] hover:bg-[#174c78] text-white transition px-6 py-3 text-sm font-medium mt-5">
              Explore Our Businesses
            </button>
          </div>

          {/* LOGOS GRID */}
          <div className="w-full md:w-3/4 mx-auto grid grid-cols-4 p-4 md:p-10">
            {[
              ihcl,
              radisson,
              conrad,
              sheraton,
              westin,
              hyatt,
              hilton,
              taj,
              iss,
              cbre,
              lemeredian,
              swastik,
              jll,
              compass,
              tataCom,
              citi,
            ].map((logo, index) => {
              const isLastCol = (index + 1) % 4 === 0;
              const isLastRow = index >= 12;

              return (
                <div
                  key={index}
                  className={`
            flex items-center justify-center h-24 md:h-32 relative
            ${
              !isLastCol
                ? "after:absolute after:right-0 after:top-0 after:h-full after:w-px after:bg-[repeating-linear-gradient(to_bottom,#D6A86E_0px,#D6A86E_4px,transparent_4px,transparent_10px)]"
                : ""
            }
            ${
              !isLastRow
                ? "before:absolute before:bottom-0 before:left-0 before:w-full before:h-px before:bg-[repeating-linear-gradient(to_right,#D6A86E_0px,#D6A86E_4px,transparent_4px,transparent_10px)]"
                : ""
            }
          `}
                >
                  <img
                    src={logo}
                    alt=""
                    className="max-h-11 md:max-h-12 object-contain"
                  />
                </div>
              );
            })}
          </div>
        </div>
        <div className="px-5 md:px-15 py-10">
          {/* HEADER */}
          <div className="flex items-start md:items-center justify-between gap-4">
            <div>
              <p className="text-xl md:text-2xl text-[#5D4A2D69]">EXPLORE</p>

              <h1 className="cormorant text-2xl md:text-[40px] font-bold text-[#5D4A2D] pb-6 md:pb-15">
                Hospitality Supply Solutions
              </h1>
            </div>

            <button className="bg-[#1f5f95] p-3 md:p-4 px-5 md:px-7 h-fit">
              <ArrowRight color="white" strokeWidth={1} />
            </button>
          </div>

          {/* SCROLL SECTION */}
          <div className="py-6 md:py-10">
            <div className="overflow-x-auto no-scrollbar">
              <div className="flex gap-4 snap-x snap-mandatory scroll-smooth">
                {[
                  { img: chinaware, name: "Chinaware" },
                  { img: cutlery, name: "Cutlery" },
                  { img: glassware, name: "Glassware" },
                  { img: furniture, name: "Furniture" },
                  { img: kitchenEquip, name: "Kitchen Equipment" },
                  { img: chinaware, name: "Chinaware" },
                  { img: cutlery, name: "Cutlery" },
                  { img: glassware, name: "Glassware" },
                  { img: furniture, name: "Furniture" },
                  { img: kitchenEquip, name: "Kitchen Equipment" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center snap-start shrink-0"
                    // 🔥 Responsive width control
                    style={{
                      width:
                        window.innerWidth < 768
                          ? "calc(100% / 2.2)" // mobile → ~2 cards
                          : "calc(100% / 5.5)", // desktop → same as before
                    }}
                  >
                    <div className="w-36 h-36 md:w-60 md:h-60 rounded-full overflow-hidden">
                      <img
                        src={item.img}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <p className="mt-3 md:mt-4 text-[#6B5B4B] text-sm md:text-lg text-center">
                      {item.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="px-15 py-20 bg-[#9E815D]">
          <div className="max-w-4xl mx-auto py-8">
            <h1
              className={`cormorant text-center text-[64px] font-bold text-white pb-5`}
            >
              Delivering Excellence Across India
            </h1>
            <p className="text-center text-[28px] font-extralight text-white/40">
              From government infrastructure to premium hospitality setups,
              Homeseva has delivered high-quality solutions across diverse
              sectors.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-6">
            {[cup, plate, plateSet].map((img, index) => (
              <div key={index} className="flex flex-col items-center">
                {/* IMAGE CARD */}
                <div className="p-2 border-4 md:border-[6px] border-[#D6A86E] w-full">
                  <img
                    src={img}
                    alt=""
                    className="md:w-108.75 w-full h-77.25 md:h-94.25 object-cover"
                  />
                </div>

                {/* TEXT */}
                <p className="text-white/80 text-sm md:text-base mt-3">
                  Location tags
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="md:py-28 md:px-24">
          <div className="max-w-350 mx-auto px-5 md:px-0">
            {/* ================= DESKTOP (UNCHANGED) ================= */}
            <div className="hidden md:grid grid-cols-3 items-center">
              {/* LEFT - VISION */}
              <div className="relative pr-16">
                <p className="prata text-[120px] text-[#bfbfbf] leading-none mb-6">
                  “
                </p>

                <h2 className="cormorant text-[32px] text-[#3b2a1a] mb-6">
                  Vision
                </h2>

                <p className="text-[15px] leading-7 text-justify text-[#6e6257] max-w-85">
                  To be a distinguished leader in integrated infrastructure,
                  hygiene, and hospitality solutions—setting new standards of
                  excellence through innovation, precision, and refined
                  execution, while shaping world-class environments across India
                  and beyond.
                </p>

                <img
                  src={smallRoom}
                  alt=""
                  className="w-30 h-30 object-cover absolute left-0 -bottom-35"
                />
              </div>

              {/* CENTER IMAGE */}
              <div className="flex justify-center">
                <img
                  src={midRoom}
                  alt=""
                  className="w-101.25 h-159.75 object-cover rounded-tr-[180px]"
                />
              </div>

              {/* RIGHT - MISSION */}
              <div className="relative pl-16">
                <img
                  src={rightRoom}
                  alt=""
                  className="w-27.5 h-27.5 object-cover absolute right-0 -top-20"
                />

                <p className="prata text-[90px] text-[#bfbfbf] leading-none mb-6">
                  “
                </p>

                <h2 className="cormorant text-[32px] text-[#3b2a1a] mb-6">
                  Mission
                </h2>

                <p className="text-[15px] leading-7 text-justify text-[#6e6257] max-w-90">
                  To craft exceptional, end-to-end solutions across
                  construction, food safety, hospitality, and operational
                  services—delivering superior quality, bespoke experiences, and
                  seamless execution. We are committed to elevating client
                  environments through expertise, trusted partnerships, and an
                  uncompromising focus on detail, performance, and long-term
                  value.
                </p>
              </div>
            </div>

            {/* ================= MOBILE (EXACT LIKE DESIGN) ================= */}
            <div className="md:hidden flex flex-col items-center text-center">
              {/* Vision */}
              <p className="prata text-[70px] text-[#bfbfbf] leading-none">“</p>

              <h2 className="cormorant text-[24px] text-[#3b2a1a] mb-4">
                Vision
              </h2>

              <p className="text-[14px] leading-6 text-[#6e6257] mb-6 px-2">
                To be a distinguished leader in integrated infrastructure,
                hygiene, and hospitality solutions—setting new standards of
                excellence through innovation, precision, and refined execution,
                while shaping world-class environments across India and beyond.
              </p>

              {/* Small Image */}
              <img
                src={smallRoom}
                alt=""
                className="w-24 h-24 object-cover mb-6"
              />

              {/* Big Image */}
              <img
                src={midRoom}
                alt=""
                className="w-101.25 h-150 object-cover rounded-tr-[140px] mb-6"
              />

              {/* Small Image */}
              <img
                src={rightRoom}
                alt=""
                className="w-24 h-24 object-cover mb-6"
              />

              {/* Mission */}
              <p className="prata text-[60px] text-[#bfbfbf] leading-none">“</p>

              <h2 className="cormorant text-[24px] text-[#3b2a1a] mb-4">
                Mission
              </h2>

              <p className="text-[14px] leading-6 text-[#6e6257] px-2">
                To craft exceptional, end-to-end solutions across construction,
                food safety, hospitality, and operational services—delivering
                superior quality, bespoke experiences, and seamless execution.
                We are committed to elevating client environments through
                expertise, trusted partnerships, and an uncompromising focus on
                detail, performance, and long-term value.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
