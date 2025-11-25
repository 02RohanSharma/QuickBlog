import { useState, useRef, useEffect } from "react";
import { assets, blogCategories } from "../../assets/assets";
import Quill from "quill";

function Addblog() {
  const editorRef = useRef(null);
  const quillRef = useRef(null);

  const [image, setImage] = useState(false);
  const [title, setTitle] = useState("");
  const [subTitle, setSubTitle] = useState("");
  const [category, setCoategory] = useState("Startup");
  const [isPublished, setIsPublished] = useState(false);

  const generateContent = async () => {};

  const handleSubmit = async (e) => {
    e.preventDefault();
  };

  useEffect(() => {
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, { theme: "snow" });
    }
  }, []);

  return (
    <div className="flex-1 bg-blue-50/50 px-5 sm:px-10 pt-5 pb-30 bg-blue-50/50">
      <div className="p-5 border border-primary/5 shadow-md shadow-primary/10 rounded-md max-w-xl bg-white">
        <form
          onSubmit={handleSubmit}
          className="space-y-5 text-sm text-gray-600 max-w-sm"
        >
          <div className="flex flex-col space-y-2">
            <p>Upload thumbnail</p>
            <label htmlFor="image">
              <img
                src={!image ? assets.upload_area : URL.createObjectURL(image)}
                alt="upload"
                className="w-25 cursor-pointer"
              />
              <input
                onChange={(e) => setImage(e.target.files[0])}
                type="file"
                id="image"
                hidden
                required
              />
            </label>
          </div>

          <div className="flex flex-col space-y-2">
            <label htmlFor="blogTitle">Blog title</label>
            <input
              onChange={(e) => setTitle(e.target.value)}
              value={title}
              type="text"
              id="blogTitle"
              placeholder="Type here"
              className="border border-gray-300 px-3 py-1 rounded outline-none"
              required
            />
          </div>

          <div className="flex flex-col space-y-2">
            <label htmlFor="subTitle">Sub title</label>
            <input
              onChange={(e) => setSubTitle(e.target.value)}
              value={subTitle}
              type="text"
              id="subTitle"
              placeholder="Type here"
              className="border border-gray-300 px-3 py-1 rounded outline-none"
              required
            />
          </div>

          <div className="flex flex-col space-y-2">
            <p>Blog Description</p>
            <div className="max-w-lg h-72 pb-22 sm:pb-10 relative">
              <div ref={editorRef} />
              <button
                type="button"
                onClick={generateContent}
                className="absolute bottom-1 right-2 ml-2 text-xs text-white bg-black/70 px-4 py-1.5 rounded hover:underline cursor-pointer"
              >
                Generate with AI
              </button>
            </div>
          </div>

          <div className="flex flex-col space-y-2">
            <label htmlFor="category">Blog category</label>
            <select
              onChange={(e) => setCoategory(e.target.value)}
              className="border border-gray-300 rounded text-gray-500 outline-none cursor-pointer p-2 w-40"
            >
              <option value="">Select Category</option>
              {blogCategories.map((item, index) => {
                return (
                  <option key={index} value={item}>
                    {item}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="publishNow" className="cursor-pointer">
              Publish Now
            </label>
            <input
              onChange={(e) => setIsPublished(e.target.checked)}
              type="checkbox"
              id="publishNow"
              checked={isPublished}
              className="scale-125 cursor-pointer"
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2 bg-primary text-white mt-3 rounded active:scale-95 hover:scale-105 transition-all cursor-pointer"
          >
            Add Blog
          </button>
        </form>
      </div>
    </div>
  );
}

export default Addblog;
