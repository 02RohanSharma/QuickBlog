import { useEffect, useState } from "react";
import { blog_data } from "../../assets/assets";
import BlogTableItem from "../../components/admin/BlogTableItem";

function ListBlog() {

  const [blogsData, setBlogsData] = useState([]);

  const fetchBlogsData = async () => {
    setBlogsData(blog_data);
  };

  useEffect(() => {
    fetchBlogsData();
  },[]);


  return (
    <div className="flex-1 px-4 sm:px-8 pt-4 pb-20 bg-blue-50/50">
      <h4 className="text-md font-semibold text-gray-600 my-4">All blogs</h4>

      <div className="relative max-w-4xl overflow-auto shadow rounded-lg scrollbar-hide bg-white">
        <table className="w-full text-sm text-gray-500">
          <thead className="text-xs text-gray-600 text-left">
            <tr>
              <th scope="col" className="px-2 py-4">
                #
              </th>
              <th scope="col" className="px-2 py-4">
                BLOG TITLE
              </th>
              <th scope="col" className="px-2 py-4 max-sm:hidden">
                Date
              </th>
              <th scope="col" className="px-2 py-4 max-sm:hidden">
                STATUS
              </th>
              <th scope="col" className="px-2 py-4">
                ACTIONS
              </th>
            </tr>
          </thead>

          <tbody>
            {blogsData.map((blog, index) => {
              return (
                <BlogTableItem
                  key={blog._id}
                  blog={blog}
                  fetchBlogs={fetchBlogsData}
                  index={index + 1}
                />
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ListBlog;
