import { useEffect, useState } from "react";
import { assets, dashboard_data } from "../../assets/assets";
import BlogTableItem from "../../components/admin/BlogTableItem";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState({
    blogs: 0,
    comments: 0,
    drafts: 0,
    recentBlogs: [],
  });

  const fetchDashboardData = async () => {
    await setDashboardData(dashboard_data);
  };

  const dashboardIconData = [
    {
      image: `${assets.dashboard_icon_1}`,
      count: `${dashboardData.blogs}`,
      type: "Blogs",
    },
    {
      image: `${assets.dashboard_icon_2}`,
      count: `${dashboardData.comments}`,
      type: "Comments",
    },
    {
      image: `${assets.dashboard_icon_3}`,
      count: `${dashboardData.drafts}`,
      type: "Drafts",
    },
  ];

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <div className="flex-1 px-4 sm:px-8 pt-4 sm:pt-8 pb-20 bg-blue-50/50">
      <div className="flex flex-wrap gap-4">
        {dashboardIconData.map((item, id) => (
          <div
            className="flex items-center gap-4 border border-primary/5 shadow-md shadow-primary/10 rounded bg-white p-4 w-40 sm:w-52 cursor-pointer hover:scale-105 transition-all"
            key={id}
          >
            <img src={item.image} alt={item.type} className="w-10 sm:w-12" />
            <div>
              <h4 className="font-semibold text-md sm:text-lg text-gray-600">
                {item.count}
              </h4>
              <p className="text-xs sm:text-sm font-light text-gray-400">
                {item.type}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="mt-8">
        <div className="flex gap-3 m-4">
          <img src={assets.dashboard_icon_4} alt="latestBlogs" />
          <h4 className="text-md font-semibold text-gray-600">Latest Blogs</h4>
        </div>

        <div className="relative max-w-4xl overflow-x-auto overflow-y-auto shadow rounded-lg scrollbar-hide bg-white">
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
              {dashboardData.recentBlogs.map((blog, index) => {
                return (
                  <BlogTableItem
                    key={blog._id}
                    blog={blog}
                    fetchBlogs={fetchDashboardData}
                    index={index + 1}
                  />
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
