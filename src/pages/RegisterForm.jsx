import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useLocation, Link } from "react-router";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import useAuth from "../hooks/useAuth";
import useAxiosSecure from "../hooks/useAxiosSecure";

const RegisterForm = () => {
  const { register, handleSubmit, reset, watch } = useForm();
  const { createUser, updateUserProfile } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const [divisions, setDivisions] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [selectedDivision, setSelectedDivision] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [preview, setPreview] = useState(null);
  const axiosSecure = useAxiosSecure();

  const togglePassword = () => setShowPassword(!showPassword);
  const toggleConfirm = () => setShowConfirm(!showConfirm);

  useEffect(() => {
    const fetchGeoData = async () => {
      const divRes = await fetch("/divisions.json");
      const distRes = await fetch("/districts.json");
      const divJson = await divRes.json();
      const distJson = await distRes.json();

      const divData = divJson.find((item) => item.type === "table")?.data || [];
      const distData =
        distJson.find((item) => item.type === "table")?.data || [];
      setDivisions(divData);
      setDistricts(distData);
    };
    fetchGeoData();
  }, []);

  const filteredDistricts = districts.filter(
    (d) => d.division_id === selectedDivision
  );
  const { mutateAsync: saveUserToDB } = useMutation({
    mutationFn: async (userData) => {
      const res = await axiosSecure.post("/users", userData);
      return res.data;
    },
  });

  const onSubmit = async (data) => {
    try {
      if (data.password !== data.confirmPassword) {
        return alert("Passwords do not match!");
      }

      const imageFile = data.avatar[0];
      const formData = new FormData();
      formData.append("image", imageFile);

      const imgRes = await axios.post(
        `https://api.imgbb.com/1/upload?key=${
          import.meta.env.VITE_IMGBB_API_KEY
        }`,
        formData
      );
      const photoURL = imgRes.data.data.url;

      const userCredential = await createUser(data.email, data.password);
      await updateUserProfile(data.name, photoURL);

      const divisionName =
        divisions.find((div) => Number(div.id) === Number(data.division))
          ?.name || "";

      const userInfo = {
        name: data.name,
        email: data.email,
        blood: data.blood,
        division: divisionName,
        district: data.district,
        avatar: photoURL,
        role: "donor", 
        status: "active", 
      };

      await saveUserToDB(userInfo);
      reset();
      navigate(from, { replace: true });
    } catch (err) {
      console.error("Registration error:", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100 px-4">
      <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg">
        <div className="text-center mb-6">
          <div className="text-4xl">🩸</div>
          <h1 className="text-2xl font-bold mt-2">Create your account</h1>
          <p className="text-sm text-gray-500">
            Or{" "}
            <Link to="/login" className="text-error link link-hover">
              sign in to existing account
            </Link>
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="label">Full Name</label>
            <input
              {...register("name")}
              type="text"
              placeholder="Enter your full name"
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="label">Email address</label>
            <input
              {...register("email")}
              type="email"
              placeholder="Enter your email"
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Blood Group */}
          <div>
            <label className="label">Blood Group</label>
            <select
              {...register("blood")}
              className="select select-bordered w-full"
              defaultValue=""
              required
            >
              <option value="" disabled>
                Select blood group
              </option>
              {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                (group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                )
              )}
            </select>
          </div>

          {/* Division */}
          <div>
            <label className="label">Division</label>
            <select
              {...register("division")}
              className="select select-bordered w-full"
              value={selectedDivision}
              onChange={(e) => {
                setSelectedDivision(e.target.value);
                setSelectedDistrict("");
              }}
              required
            >
              <option value="" disabled>
                Select division
              </option>
              {divisions.map((div) => (
                <option key={div.id} value={div.id}>
                  {div.name}
                </option>
              ))}
            </select>
          </div>

          {/* District */}
          <div>
            <label className="label">District</label>
            <select
              {...register("district")}
              className="select select-bordered w-full"
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              disabled={!selectedDivision}
              required
            >
              <option value="" disabled>
                Select district
              </option>
              {filteredDistricts.map((dist) => (
                <option key={dist.id} value={dist.name}>
                  {dist.name}
                </option>
              ))}
            </select>
          </div>

          {/* Avatar Upload */}
          <div>
            <label className="label">Upload Avatar</label>
            <input
              type="file"
              accept="image/*"
              {...register("avatar")}
              onChange={(e) =>
                setPreview(URL.createObjectURL(e.target.files[0]))
              }
              className="file-input file-input-bordered w-full"
              required
            />
            {preview && (
              <img
                src={preview}
                alt="preview"
                className="w-20 h-20 mt-2 rounded-full object-cover"
              />
            )}
          </div>

          {/* Password */}
          <div>
            <label className="label">Password</label>
            <div className="relative">
              <input
                {...register("password")}
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="input input-bordered w-full pr-10"
                required
              />
              <button
                type="button"
                onClick={togglePassword}
                className="absolute inset-y-0 right-2 flex items-center"
              >
                👁
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="label">Confirm Password</label>
            <div className="relative">
              <input
                {...register("confirmPassword")}
                type={showConfirm ? "text" : "password"}
                placeholder="Confirm your password"
                className="input input-bordered w-full pr-10"
                required
              />
              <button
                type="button"
                onClick={toggleConfirm}
                className="absolute inset-y-0 right-2 flex items-center"
              >
                👁
              </button>
            </div>
          </div>

          <button className="btn bg-red-600 w-full mt-4 text-white">
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterForm;
