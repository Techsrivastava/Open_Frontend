import { useParams } from "react-router-dom";
import { menuData } from "../../Data/data";

const MenuPage = () => {
  const { category } = useParams();
  const data = menuData[category];

  if (!data) {
    return <h2>Category not found!</h2>;
  }

  return (
    <div className="w-full px-4 md:px-16 lg:px-24 py-3 font-poppins">
      <div className="max-w-screen-xl mx-auto bg-white md:py-[50px]">
        <div className="flex flex-col lg:flex-row lg:gap-10">
          {/* Text Section */}
          <div className="lg:w-1/2 mb-6 lg:mb-0">
            <h2 className="text-3xl md:text-4xl font-medium text-[#212529] mb-2">
              {data.title}
            </h2>
            <p className="text-sm text-gray-500 mb-4">Published on: {data.date}</p>
            
            {data.description && (
              <p className="text-[12px] md:text-[14px] leading-6 font-normal text-[#212529] mb-4">
                {data.description}
              </p>
            )}

            {/* Buttons Section */}
            {data.buttons && (
              <div className="flex md:flex-row gap-4 mt-6">
                {data.buttons.map((btn) => (
                  <div
                    key={btn.id}
                    className="bg-white border border-gray-200 rounded-xl shadow-md p-4 text-center w-full sm:w-auto"
                  >
                    <img
                      src={btn.image}
                      alt={btn.title}
                      className="w-8 h-8 mx-auto mb-2"
                    />
                    <h3 className="text-sm font-semibold mb-2">{btn.title}</h3>
                    <button className="bg-[#0E2D33] text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
                      {btn.action}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Image Section */}
          {data.images && (
            <div className="lg:w-1/2 columns-2 gap-4 space-y-4">
              {data.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-[250px] rounded-xl shadow-md object-cover mb-4"
                  style={{ breakInside: "avoid" }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
