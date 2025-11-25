import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-between items-center gap-2 py-5 px-8 sm:px-20 xl:px-32">
      <img
        src={assets.logo}
        alt="logo"
        className="cursor-pointer w-28 sm:w-40 active:scale-105 transition-all"
        onClick={() => navigate("/")}
      />
      <button
        className="flex items-center gap-1 sm:gap-2 cursor-pointer bg-primary text-white text-xs sm:text-sm rounded-full px-3 py-1 sm:px-6 sm:py-2.5 active:scale-105 transition-all"
        onClick={() => navigate("/admin")}
      >
        Login <img src={assets.arrow} alt="arrow" className="w-2 sm:w-3" />
      </button>
    </div>
  );
};

export default Navbar;
