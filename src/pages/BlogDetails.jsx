import { useParams, Link } from "react-router";
import { useEffect, useState } from "react";
import useAxiosSecure from "../hooks/useAxiosSecure";

const BlogDetails = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosSecure
      .get(`/blogs/${id}`)
      .then((res) => {
        setBlog(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id, axiosSecure]);

  if (loading) return <p className="text-center">Loading blog...</p>;
  if (!blog) return <p className="text-center text-red-500">Blog not found.</p>;

  return (
    <div className="max-w-3xl mx-auto p-4">
      {/* Back Button */}
      <div className="mb-4">
        <Link to="/blogs" className="btn btn-sm btn-outline btn-error">
          ← Back to Blogs
        </Link>
      </div>

      {/* Blog Content */}
      <img
        src={blog.thumbnail}
        alt="Thumbnail"
        className="rounded mb-4 w-full h-64 object-cover"
      />
      <h1 className="text-3xl font-bold text-error mb-4">{blog.title}</h1>
      <div
        className="text-gray-700 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />
    </div>
  );
};

export default BlogDetails;
