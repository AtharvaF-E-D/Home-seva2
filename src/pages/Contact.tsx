import contactMain from "../assets/contact-main.png";
import contact2 from "../assets/contact-2.jpg";

const Contact = () => {
  return (
    <>
      <div
        style={{ backgroundImage: `url(${contactMain})` }}
        className="bg-cover bg-center bg-no-repeat min-h-76 md:min-h-127.75 flex items-center justify-center px-4"
      >
        <div className="w-full max-w-sm md:min-w-3xl bg-[#024338C7] text-white py-6 md:py-10 px-6 md:px-15 shadow-2xl text-center">
          <h1 className="cormorant text-2xl md:text-[32px] font-bold mb-2 md:mb-4">
            Contact Us
          </h1>

          <p className="text-sm md:text-lg text-white/90 leading-relaxed">
            Let’s Connect & Build Something Exceptional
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

      <div className="bg-[#fff6e7] px-5 md:px-15 py-10 md:py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
          {/* LEFT */}
          <div>
            <h2 className="cormorant text-xl md:text-2xl text-[#3b2a1a] mb-2">
              Get in Touch
            </h2>

            <p className="text-[#6e6257] text-sm mb-6">Send us a message</p>

            <div className="flex flex-col gap-4">
              {/* FIELD */}
              <div>
                <label className="text-xs text-[#6e6257] block mb-1">
                  Full Name*
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full bg-[#E6E6E6] px-4 py-2.5 rounded text-sm outline-none"
                />
              </div>

              <div>
                <label className="text-xs text-[#6e6257] block mb-1">
                  Email Address*
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-[#E6E6E6] px-4 py-2.5 rounded text-sm outline-none"
                />
              </div>

              <div>
                <label className="text-xs text-[#6e6257] block mb-1">
                  Mobile Number
                </label>
                <input
                  type="text"
                  placeholder="Enter your phone number"
                  className="w-full bg-[#E6E6E6] px-4 py-2.5 rounded text-sm outline-none"
                />
              </div>

              <div>
                <label className="text-xs text-[#6e6257] block mb-1">
                  Subject*
                </label>
                <textarea
                  placeholder="Write your message here..."
                  rows={4}
                  className="w-full bg-[#E6E6E6] px-4 py-2.5 rounded text-sm outline-none resize-none"
                />
              </div>

              <button className="bg-[#1f5f95] hover:bg-[#174c78] text-white py-3 rounded text-sm mt-2 transition">
                Explore Our Businesses
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="h-full">
            <img src={contact2} alt="" className="w-full h-auto object-cover" />
          </div>
        </div>
      </div>
      {/* BOTTOM INFO */}
      <div className="bg-[#EBCBA36B] w-full p-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-2xl md:text-center">
        <div>
          <p className="text-[#3b2a1a] font-medium mb-1 cormorant">
            📍 Address
          </p>
          <p className="text-sm text-[#6e6257]">[Your Office Address Here]</p>
        </div>

        <div>
          <p className="text-[#3b2a1a] font-medium mb-1 cormorant">📞 Phone</p>
          <p className="text-sm text-[#6e6257]">+91 XXXXX XXXXX</p>
        </div>

        <div>
          <p className="text-[#3b2a1a] font-medium mb-1 cormorant">✉️ Email</p>
          <p className="text-sm text-[#6e6257]">info@homeseva.com</p>
        </div>
      </div>
    </>
  );
};

export default Contact;
