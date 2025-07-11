import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router"; // ✅ Fixed router and added navigate
import { useState } from "react";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useUserRole from "../../hooks/useUserRole";

const ContentManagement = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const navigate = useNavigate(); // ✅ used for redirect
  const [filter, setFilter] = useState("");
  const { role, roleLoading } = useUserRole();

  const { data: blogs = [], isLoading } = useQuery({
    queryKey: ["blogs", filter],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/blogs${filter ? `?status=${filter}` : ""}`
      );
      return res.data;
    },
    enabled: !roleLoading,
  });

  const { mutate: updateStatus } = useMutation({
    mutationFn: async ({ id, status }) =>
      axiosSecure.patch(`/blogs/${id}/status`, { status }),
    onSuccess: () => queryClient.invalidateQueries(["blogs"]),
  });

  const { mutate: deleteBlog } = useMutation({
    mutationFn: async (id) => axiosSecure.delete(`/blogs/${id}`),
    onSuccess: () => queryClient.invalidateQueries(["blogs"]),
  });

  const handlePublishConfirm = (blogId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This blog will be published!",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Publish!",
    }).then((result) => {
      if (result.isConfirmed) {
        updateStatus({ id: blogId, status: "published" });

        Swal.fire("Published!", "The blog is now published.", "success").then(
          () => {
            navigate("/blogs"); // ✅ Redirect to public blog page
          }
        );
      }
    });
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Content Management</h2>
        {(role === "admin" || role === "volunteer") && (
          <Link
            to="/dashboard/content-management/add-blog"
            className="btn btn-error"
          >
            Add Blog
          </Link>
        )}
      </div>

      <div className="mb-4">
        <select
          className="select select-bordered"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">All</option>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
      </div>

      {isLoading || roleLoading ? (
        <p className="text-center">Loading blogs...</p>
      ) : blogs.length === 0 ? (
        <p className="text-center text-gray-500">No blogs found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {blogs.map((blog) => (
            <div key={blog._id} className="card shadow-md p-4">
              <img
                src={blog.thumbnail}
                alt="thumbnail"
                className="h-40 w-full object-cover mb-2 rounded"
              />
              <h3 className="font-bold text-lg">{blog.title}</h3>
              <p className="text-sm text-gray-600 capitalize">
                Status: {blog.status}
              </p>

              {role === "admin" && (
                <div className="flex gap-2 mt-2 flex-wrap">
                  {blog.status === "draft" && (
                    <button
                      onClick={() => handlePublishConfirm(blog._id)}
                      className="btn btn-success btn-sm"
                    >
                      Publish
                    </button>
                  )}
                  {blog.status === "published" && (
                    <button
                      onClick={() =>
                        updateStatus({ id: blog._id, status: "draft" })
                      }
                      className="btn btn-warning btn-sm"
                    >
                      Unpublish
                    </button>
                  )}
                  <button
                    onClick={() => {
                      Swal.fire({
                        title: "Are you sure?",
                        text: "You won’t be able to revert this!",
                        icon: "warning",
                        showCancelButton: true,
                        confirmButtonColor: "#d33",
                        cancelButtonColor: "#3085d6",
                        confirmButtonText: "Yes, delete it!",
                      }).then((result) => {
                        if (result.isConfirmed) {
                          deleteBlog(blog._id);
                          Swal.fire(
                            "Deleted!",
                            "The blog has been deleted.",
                            "success"
                          );
                        }
                      });
                    }}
                    className="btn btn-error btn-sm"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ContentManagement;
