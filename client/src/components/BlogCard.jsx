import { blog_data } from "../assets/assets";
import { useNavigate } from "react-router-dom";

function BlogCard({ menu }) {
  const navigate = useNavigate();

  const filterData =
    menu === "All"
      ? blog_data
      : blog_data.filter((blog) => blog.category === menu);

  return (
    <div className="flex flex-wrap justify-center gap-8 mx-10">
      {filterData.map((blog) => (
        <div
          key={blog._id}
          onClick={() => navigate(`/blog/${blog._id}`)}
          className="rounded-lg overflow-hidden w-52 sm:w-60 cursor-pointer shadow hover:scale-102 hover:shadow-primary/25 duration"
        >
          <img
            src={blog.image}
            alt={blog.image}
            className="object-cover w-full"
          />
          <div className="px-4 pt-4 pb-8 space-y-2">
            <button className="text-xs bg-primary/20 text-primary px-3 py-0.5 rounded-full">
              {blog.category}
            </button>
            <h4 className="text-sm font-semibold">{blog.title}</h4>
            <p className="text-xs text-gray-600">{blog.subTitle}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default BlogCard;
