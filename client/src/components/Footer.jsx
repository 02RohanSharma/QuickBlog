import { assets, footer_data } from "../assets/assets";
import {useNavigate} from "react-router-dom";

function Footer() {
    const navigate = useNavigate();
  return (
    <div className="mt-20 bg-primary/10 px-6 sm:px-20">
      <div className="flex flex-wrap justify-center sm:justify-between gap-10 py-10">
        <div className="w-56 sm:w-[30%]">
          <img src={assets.logo} alt="logo" className="w-28 sm:w-40 cursor-pointer active:scale-105 transition-all" onClick={() => navigate("/")}/>
          <p className="text-sm text-gray-500 mt-2">
            This is your space to think out loud, to share what matters, and to
            write without filters. Weather it's one word or thousand, your story
            starts right here.
          </p>
        </div>

        <div className="flex flex-wrap justify-between gap-5 w-56 sm:w-[50%]">
          {footer_data.map((item, id) => (
            <div key={id}>
                <h5 className="font-semibold text-sm pb-2">{item.title}</h5>
                {item.links.map((link) => (
                    <p className="text-gray-500 mt-2 cursor-pointer hover:text-primary text-xs hover:underline transition-all" key={link} onClick={() => navigate("/")}>{link}</p>
                ))}
                </div>
          ))}
        </div>
      </div>

      <hr className="text-gray-500" />
      <p className="text-center text-xs sm:text-sm text-gray-500 py-5">
        Copyright 2025 © QuickBlog All Right Reserved
      </p>
    </div>
  );
}

export default Footer;
