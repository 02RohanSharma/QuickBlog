import { assets } from "../../assets/assets";

import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "../../components/admin/Sidebar";

function Layout() {
  const navigate = useNavigate();

  const logout = () => {
    navigate("/");
  };

  return (
    <>
      <div className="fixed top-0 left-0 right-0 flex justify-between items-center gap-2 py-5 px-8 sm:px-20 xl:px-32 shadow-xs h-[70px] bg-white z-50">
        <img
          src={assets.logo}
          alt="logo"
          className="cursor-pointer w-28 sm:w-40 active:scale-105 transition-all"
          onClick={() => navigate("/")}
        />
        <button
          className="flex items-center gap-1 sm:gap-2 cursor-pointer bg-primary text-white text-xs sm:text-sm rounded-full px-3 py-1 sm:px-6 sm:py-2.5 active:scale-105 transition-all"
          onClick={logout}
        >
          Logout
        </button>
      </div>

      <div className="flex pt-[70px] h-screen">
        <div className="fixed top-[70px] left-0 h-[calc(100vh-70px)] overflow-y-auto border-r border-gray-200 bg-white sm:min-w-50 md:min-w-64">
          <Sidebar />
        </div>

        <div className="ml-12 sm:ml-56 md:ml-64 flex-1 overflow-y-auto h-[calc(100vh-70px)]">
          <Outlet />
        </div>
      </div>
    </>
  );
}

export default Layout;
