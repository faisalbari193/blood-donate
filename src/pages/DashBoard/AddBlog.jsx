import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import JoditEditor from "jodit-react";
import axios from "axios";
import { useNavigate } from "react-router";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Swal from "sweetalert2";

const AddBlog = () => {
  const { register, handleSubmit, reset } = useForm();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const [content, setContent] = useState("");

  const { mutateAsync: saveBlog } = useMutation({
    mutationFn: async (data) => {
      const res = await axiosSecure.post("/blogs", data);
      return res.data;
    },
  });

  const onSubmit = async (data) => {
    try {
      const imageFile = data.thumbnail[0];
      const formData = new FormData();
      formData.append("image", imageFile);

      const imgRes = await axios.post(
        `https://api.imgbb.com/1/upload?key=${
          import.meta.env.VITE_IMGBB_API_KEY
        }`,
        formData
      );

      const thumbnail = imgRes.data.data.url;

      await saveBlog({
        title: data.title,
        thumbnail,
        content,
      });

      // ✅ Success alert
      Swal.fire({
        icon: "success",
        title: "Blog Created!",
        text: "Your blog has been successfully created.",
        confirmButtonColor: "#d33",
        confirmButtonText: "Go to Content Management",
      }).then(() => {
        navigate("/dashboard/content-management");
      });

      reset();
      setContent("");
    } catch (error) {
      console.error("Blog creation failed:", error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong while creating the blog.",
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-red-700">
        Add New Blog
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Blog Title */}
        <div>
          <label className="block mb-2 font-semibold">Blog Title</label>
          <input
            {...register("title")}
            className="input input-bordered w-full"
            placeholder="Enter blog title"
            required
          />
        </div>

        {/* Blog Thumbnail */}
        <div>
          <label className="block mb-2 font-semibold">Blog Thumbnail</label>
          <input
            type="file"
            {...register("thumbnail")}
            className="file-input file-input-bordered w-full"
            required
          />
        </div>

        {/* Blog Content */}
        <div>
          <label className="block mb-2 font-semibold">Content</label>
          <JoditEditor
            value={content}
            onBlur={(newContent) => setContent(newContent)}
          />
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <button className="btn btn-error w-full md:w-1/2">Create Blog</button>
        </div>
      </form>
    </div>
  );
};

export default AddBlog;
