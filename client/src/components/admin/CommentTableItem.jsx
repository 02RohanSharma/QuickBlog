import { assets } from "../../assets/assets";

function CommentTableItem({ comment, fetchComments }) {
  const { blog, createdAt, _id } = comment;
  const BlogDate = new Date(createdAt);

  return (
    <tr key={comment._id} className="border-y border-gray-300">
      <td className="px-2 py-4">
        <div className="space-y-4 font-semibold">
          <p>
            Blog: <span className="font-normal">{blog.title}</span>
          </p>
          <div>
            <p>
              Name: <span className="font-normal">{comment.name}</span>
            </p>
            <p>
              Comment: <span className="font-normal">{comment.content}</span>
            </p>
          </div>
        </div>
      </td>
      <td className="px-2 py-4">{BlogDate.toLocaleDateString()}</td>
      <td className="px-2 py-4 flex gap-3">
        <div className="flex gap-3">
          {!comment.isApproved ? (
            <img
              src={assets.tick_icon}
              alt="ticIcon"
              className="w-5 hover:scale-110 transition-all cursor-pointer"
            />
          ) : (
            <p className="text-xs border border-green-600 bg-green-100 text-green-600 rounded-full px-3 py-1">
              Approved
            </p>
          )}
          <img
            src={assets.bin_icon}
            alt="binIcon"
            className="w-5 hover:scale-110 transition-all cursor-pointer"
          />
        </div>
      </td>
    </tr>
  );
}

export default CommentTableItem;
