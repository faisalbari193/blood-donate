import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FaEdit, FaSave } from "react-icons/fa";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";

const ProfilePage = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [editMode, setEditMode] = useState(false);
  const { register, handleSubmit, reset, watch } = useForm();

  const formValues = watch();

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await axiosSecure.get(`/users/${user.email}`);
      reset(res.data); // This sets avatar, name, district, etc.
    };
    if (user?.email) {
      fetchProfile();
    }
  }, [user, reset, axiosSecure]);

  const onSubmit = async (data) => {
    try {
      await axiosSecure.patch(`/users/${user.email}`, data);
      setEditMode(false);
    } catch (error) {
      console.error("Update failed", error);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow-md mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">My Profile</h2>
        <button
          onClick={() => setEditMode(!editMode)}
          className="btn btn-sm btn-outline"
        >
          {editMode ? (
            <>
              <FaSave /> Save
            </>
          ) : (
            <>
              <FaEdit /> Edit
            </>
          )}
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Avatar */}
        <div className="flex flex-col items-center">
          <img
            src={
              formValues.avatar ||
              "https://i.ibb.co/BHXPP5Hr/avatar-profile-icon-flat-style-male-user-profile-default.jpg"
            }
            alt="avatar"
            className="w-24 h-24 rounded-full object-cover mb-2"
          />
        </div>

        {/* Name */}
        <div>
          <label className="label">Full Name</label>
          <input
            {...register("name")}
            type="text"
            className="input input-bordered w-full"
            disabled={!editMode}
          />
        </div>

        {/* Email */}
        <div>
          <label className="label">Email</label>
          <input
            type="email"
            className="input input-bordered w-full bg-gray-100 cursor-not-allowed"
            value={user.email}
            disabled
          />
        </div>

        {/* Division */}
        <div>
          <label className="label">Division</label>
          <input
            {...register("division")}
            type="text"
            className="input input-bordered w-full"
            disabled={!editMode}
          />
        </div>

        {/* District */}
        <div>
          <label className="label">District</label>
          <input
            {...register("district")}
            type="text"
            className="input input-bordered w-full"
            disabled={!editMode}
          />
        </div>

        {/* Blood Group */}
        <div>
          <label className="label">Blood Group</label>
          <select
            {...register("blood")}
            className="select select-bordered w-full"
            disabled={!editMode}
          >
            <option>A+</option>
            <option>A-</option>
            <option>B+</option>
            <option>B-</option>
            <option>O+</option>
            <option>O-</option>
            <option>AB+</option>
            <option>AB-</option>
          </select>
        </div>

        {editMode && (
          <button type="submit" className="btn btn-error w-full text-white">
            Save Changes
          </button>
        )}
      </form>
    </div>
  );
};

export default ProfilePage;
