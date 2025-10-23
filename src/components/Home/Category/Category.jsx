import React, { use, useEffect, useState } from 'react';

const Category = ({ toysDataPromises }) => {
  const data = use(toysDataPromises);
  const [subCategory, setSubCategory] = useState([]);

  useEffect(() => {
    const category = () => {
      const categoryArray = data.map((res) => res);
      setSubCategory(categoryArray);
    };
    category();
    return;
  }, []);

  return (
    <div className="max-w-[1440px] mx-auto px-2 mt-20">
      <div className="flex flex-col items-center justify-center ">
        <h2 className="text-4xl font-bold bg-[linear-gradient(160deg,rgba(99,46,227,1)_0%,rgba(159,98,242,1)_100%)] text-transparent bg-clip-text p-4">
          Top Category
        </h2>
        <p className="text-lg">Most Visited Category in this website</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 mt-10 gap-5 gap-y-10">
        {subCategory.map((result, i) => (
          <div key={i} className="flex justify-center">
            <div className="relative bg-white border border-gray-300 hover:border-[#632EE3] w-full px-3 py-4 md:py-10 rounded-2xl flex flex-col md:flex-row items-center justify-center gap-2 hover:shadow-lg hover:-translate-y-1 shadow-[#632EE3] transition-all duration-300">
              <div className="w-16 h-16">
                <img
                  className="h-full w-full  rounded-full object-contain"
                  src={result.categoryImg}
                />
              </div>
              <button className="md:text-lg font-semibold  hover:bg-[linear-gradient(160deg,rgba(99,46,227,1)_0%,rgba(159,98,242,1)_100%)] hover:text-transparent bg-clip-text  cursor-pointer">
                {result.subCategory}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;
