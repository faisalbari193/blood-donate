import { useEffect, useState } from "react";
import { Link } from "react-router";
import useAxiosSecure from "../hooks/useAxiosSecure";

const BlogPage = () => {
  const axiosSecure = useAxiosSecure();
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosSecure
      .get("/blogs?status=published")
      .then((res) => {
        setBlogs(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [axiosSecure]);

  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="px-4 py-10 md:px-10 lg:px-20 bg-base-100 min-h-screen">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-error">Our Blog</h1>
        <p className="text-gray-600 max-w-xl mx-auto mt-2">
          Explore stories, tips, and community health updates.
        </p>
        <input
          type="text"
          placeholder="Search blog title"
          className="input input-bordered mt-4 w-full md:w-96"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : filteredBlogs.length === 0 ? (
        <p className="text-center text-gray-500">No published blogs found.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {filteredBlogs.map((blog) => (
            <div
              key={blog._id}
              className="rounded-xl shadow-md overflow-hidden bg-white flex flex-col"
            >
              <img
                src={blog.thumbnail}
                alt={blog.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-4 flex flex-col flex-grow">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  {blog.title}
                </h2>
                <p className="text-sm text-gray-600 flex-grow">
                  {blog.description?.slice(0, 100)}...
                </p>
                <Link
                  to={`/blog/${blog._id}`}
                  className="mt-4 inline-block text-error font-medium hover:underline"
                >
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default BlogPage;
