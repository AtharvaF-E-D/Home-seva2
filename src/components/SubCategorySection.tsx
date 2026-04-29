
const SubCategorySection = ({ data }) => {

    const subCat = data

    console.log(subCat)


  return (
    <div className="py-16 md:px-10 px-5 bg-[#fff6e7]">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 items-stretch">
        {subCat.map((item, index) => (
          <div key={index} className="flex flex-col h-full group">
            {/* IMAGE */}
            <div className="relative overflow-hidden border-4 border-[#C89B5E]">
              <img
                src={item.img}
                alt={item.title}
                className="w-79.25 h-86.75 object-cover transition-transform duration-500 group-hover:scale-105"
              />

            </div>

            {/* CONTENT */}
            <div className="flex flex-col grow">
                <h1 className="text-xl font-semibold text-[#5D4A2D] text-center pt-2">{item.title}</h1>
              {/* DESCRIPTION */}
              <p className="text-center text-sm text-[#5D4A2D] mt-4 px-2 grow">
               {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubCategorySection;
