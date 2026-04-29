import { useNavigate } from "react-router-dom";

const CategorySection = ({ data }) => {
  const navigate = useNavigate();

  console.log(data);

  return (
    <div className="py-16 md:px-10 px-5 bg-[#fff6e7]">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 items-stretch">
        {data.categories.map((item, index) => (
          <div key={index} className="flex flex-col h-full group">
            {/* IMAGE */}
            <div className="relative overflow-hidden border-4 border-[#C89B5E]">
              <img
                src={item.img}
                alt={item.title}
                className="w-79.25 h-86.75 object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black via-black/30 to-transparent"></div>

              <p className="absolute bottom-4 left-0 w-full text-center text-white text-lg font-medium">
                {item.title}
              </p>
            </div>

            {/* CONTENT */}
            <div className="flex flex-col grow">
              {/* DESCRIPTION */}
              <p className="text-center text-sm text-[#5D4A2D] mt-4 px-2 grow">
                {item.desc}
              </p>

              {/* BUTTON */}
              <button
                onClick={() =>
                  navigate("/sub-categories", {
                    state: {
                      categories: item.subcat,
                      title: data.title,
                      desc: data.description,
                    },
                  })
                }
                className="mt-4 w-full border border-[#18629F] text-[#18629F] px-6 py-2 hover:bg-[#18629F] hover:text-white transition"
              >
                Explore →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategorySection;
