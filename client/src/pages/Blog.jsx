import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { assets, blog_data, comments_data } from "../assets/assets";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Moment from "moment";

const Blog = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [Comments, setComments] = useState([]);

  const [name, setName] = useState("");
  const [content, setContent] = useState("");

  const fetchBlogData = async () => {
    const data = blog_data.find((item) => item._id === id);
    await setData(data);
  };

  const fetchCommentsData = async () => {
    await setComments(comments_data);
  };

  const addComment = async (e) => {
    e.preventDefault();
  };

  useEffect(() => {
    fetchBlogData();
    fetchCommentsData();
  }, []);

  return data ? (
    <div>
      <Navbar />

      <div className="flex flex-col items-center gap-3 text-center relative mt-20 mb-10 sm:mb-15 w-56 sm:w-[60%] mx-auto">
        <p className="px-5 sm:px-10 xl:px-12 text-xs sm:text-sm text-primary">
          Published on {Moment(data.createdAt).format("MMMM Do YYYY")}
        </p>

        <h1 className="text-xl sm:text-5xl text-gray-700 font-semibold sm:leading-14">
          {data.title}
        </h1>

        <p className="text-gray-500 text-xs sm:text-base font-light">
          {data.subTitle}
        </p>

        <p className="px-3 sm:px-5 py-1 xl:px-12 mt-2 rounded-full text-xs sm:text-sm bg-primary/10 text-primary border border-primary/40">
          Rohan Sharma
        </p>
        <img
          src={assets.gradientBackground}
          alt="gradientBackground"
          className="absolute top-5 sm:-top-50 -z-1 opacity-50"
        />
      </div>

      <div className="flex flex-col items-center gap-5 sm:gap-10 w-[75%] sm:w-[65%] m-auto">
        <img
          src={data.image}
          alt="BlogImage"
          className="rounded-lg sm:rounded-2xl"
        />
        <div
          className="rich-text w-[88%]"
          dangerouslySetInnerHTML={{ __html: data.description }}
        />

        {/* Comments Data */}

        <div className="mt-10 w-[86%]">
          <p className="font-semibold mb-8 text-lg sm:text-xl">
            Comments ({Comments.length})
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {Comments.map((item) => (
              <div
                key={item._id}
                className="relative bg-primary/5 border border-primary/10 rounded-lg max-w-[100%] p-4 text-gray-600"
              >
                <div className="flex items-center gap-2 mb-2">
                  <img src={assets.user_icon} alt="userIcon" className="w-5" />
                  <p className="font-medium">{item.name}</p>
                </div>
                <p className="text-sm max-w-md pl-7">{item.content}</p>
                <div className="text-end text-xs max-w-md  mt-1">
                  {Moment(item.createdAt).format("MMMM Do YYYY")}
                </div>
              </div>
            ))}
          </div>

          {/* Comments Form */}

          <div className="mt-12 m-auto w-[100%] sm:w-[60%] text-sm sm:text-base">
            <h1 className="font-semibold mb-6 text-lg sm:text-xl">
              Add your comment
            </h1>
            <form onSubmit={addComment} className="space-y-2">
              <input
                onChange={(e) => setName(e.target.value)}
                type="text"
                placeholder="Name"
                className="w-full border border-gray-400 px-3 py-1.5 rounded-md outline-none"
                required
              />
              <textarea
                onChange={(e) => setContent(e.target.value)}
                placeholder="Comment"
                className="w-full border border-gray-400 px-3 py-2 rounded-md  outline-none min-h-40"
                required
              ></textarea>
              <button
                type="submit"
                className="bg-primary text-white rounded-md px-4 py-1.5 active:scale-95 transition-transform cursor-pointer"
              >
                Submit
              </button>
            </form>
          </div>

          {/* Share Button */}
          <div className="mt-15 m-auto w-[100%] sm:w-[60%]">
            <p className="font-semibold mb-4 text-base sm:text-lg text-gray-600">
              Share this article on social media
            </p>
            <div className="flex gap-5">
              <img src={assets.facebook_icon} alt="facebook" className="cursor-pointer w-10 active:scale-120 transition-all"/>
              <img src={assets.twitter_icon} alt="facebook" className="cursor-pointer w-10 active:scale-120 transition-all"/>
              <img src={assets.googleplus_icon} alt="google" className="cursor-pointer w-10 active:scale-120 transition-all"/>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  ) : (
    <div>Loading...</div>
  );
};

export default Blog;
