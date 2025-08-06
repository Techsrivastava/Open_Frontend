
import { useEffect } from "react";
import { menuData } from "../../Data/data"; // Ensure correct path
import { useNavigate } from "react-router-dom";


console.log(menuData); // Check if data is being imported correctly


const TreksLayout = ({ category}) => {
  const navigate = useNavigate();
  const trekData = menuData[category]; // Fetching Treks Data
  useEffect(() => {
    if (!trekData) {
      navigate("*"); // Yahan "/" ki jagah aap apne desired page ka path daal sakte ho
    }
  }, [trekData, navigate]);

  if (!trekData) {
    return null; // Kyunki navigate ho chuka hoga, kuch return karne ki zaroorat nahi
  }

  return (
    <div className="w-full px-4 md:px-16 lg:px-24 py-3  font-poppins">
      <div className="max-w-screen-xl mx-auto bg-white md:py-[50px]">
        <div className="flex flex-col lg:flex-row lg:gap-10">
          {/* Text Section */}
          <div className="lg:w-1/2 mb-6 lg:mb-0">
            <h2 className="text-3xl md:text-4xl font-medium text-[#212529] mb-4">
              {trekData.title}
            </h2>
            <p className="text-[12px] md:text-[14px] leading-6 font-normal text-[#212529] mb-4">
              {trekData.description}
            </p>

            {/* Buttons Section */}
            <div className="flex md:flex-row gap-4 mt-6">
              {trekData.buttons?.map((btn) => (
                <div
                  key={btn.id}
                  className="bg-white border border-gray-200 rounded-xl shadow-md p-4 text-center w-full sm:w-auto"
                > 
                  <img src={btn.image} alt={btn.title} className="w-8 h-8 mx-auto mb-2" />
                  <h3 className="text-sm font-semibold mb-2">{btn.title}</h3>
                  <button className="bg-[#0E2D33] text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
                    {btn.action}
                  </button>
                </div>
              ))  || []}
            </div>
          </div>

          {/* Image Section */}
          <div className="lg:w-1/2 columns-2 gap-4 space-y-4">
  {trekData.images?.map((img, index) => {
    const heights = [250, 180, 180, 250]; // Matching the reference heights
    return (
      <img
        key={index}
        src={img}
        alt={`Gallery ${index + 1}`}
        className={`w-full h-[${heights[index % heights.length]}px]  rounded-xl shadow-md object-cover mb-4`}
        style={{ breakInside: "avoid" }}
      />
    );
  }) || []}
</div>

        </div>
      </div>
    </div>
  );
};

export default TreksLayout;
