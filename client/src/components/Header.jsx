import { assets } from "../assets/assets";

const Header = () => {
  return (
    <div className="mt-20 mb-15 flex flex-col items-center gap-8 text-center mx-8 sm:mx-16 relative">
      <div className="flex gap-3 px-5 sm:px-10 xl:px-12 py-1 rounded-full text-xs sm:text-sm bg-primary/10 text-primary border border-primary/40">
        New : AI feature integrated
        <img src={assets.star_icon} alt="starIcon" />
      </div>

      <h1 className="text-3xl sm:text-6xl text-gray-700 font-semibold sm:leading-16">
        Your own <span className="text-primary">blogging</span>
        <br />
        platform.
      </h1>

      <p className="text-gray-500 text-xs sm:text-base font-light">
        This is your space to think out loud, to share what matters, and to
        write without filters. Weather it's <br /> one word or thousand, your
        story starts right here.
      </p>

      <form className="flex justify-between max-w-lg max-sm:scale-100 border border-gray-300 bg-white overflow-hidden rounded-md w-56 sm:w-100 lg:w-120">
        <input
          type="text"
          placeholder="search blogs"
          className="w-full outline-none pl-4"
          required
        />
        <button
          type="submit"
          className="cursor-pointer bg-primary text-white text-sm rounded-md px-3 sm:px-8 py-1 sm:py-3 m-1.5 hover:scale-105 transition-all"
        >
          Search
        </button>
      </form>

      <img
        src={assets.gradientBackground}
        alt="gradientBackground"
        className="absolute top-5 sm:-top-50 -z-1 opacity-50"
      />
    </div>
  );
};

export default Header;
