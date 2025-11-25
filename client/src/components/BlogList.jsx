import { useState } from "react";
import { motion } from "motion/react";
import { blogCategories } from "../assets/assets";
import BlogCard from "./BlogCard";

function BlogList() {
  const [menu, setMenu] = useState("All");

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mx-10">
        {blogCategories.map((item) => (
          <div key={item} className="relative text-xs sm:text-sm">
            <button
              className={`text-gray-500 px-2 sm:px-3 py-0.5 cursor-pointer ${
                item === menu ? "text-white" : ""
              }`}
              onClick={() => setMenu(item)}
            >
              {item}
              {menu === item && (
                <motion.div
                  layoutId="underline"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="absolute bg-primary left-0 right-0 top-0 h-6 -z-1 rounded-full"
                />
              )}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <BlogCard menu={menu} />
      </div>
    </div>
  );
}

export default BlogList;
