import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";

const CreateDonationRequest = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { register, handleSubmit, watch, reset } = useForm();
  const [divisions, setDivisions] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [dbUser, setDbUser] = useState(null);

  const selectedDivision = watch("recipientDivision");

  // MongoDB থেকে ইউজার ডাটা ফেচ করা
  useEffect(() => {
    const fetchDbUser = async () => {
      try {
        const res = await axiosSecure.get(`/users/${user.email}`);
        setDbUser(res.data);
      } catch (err) {
        console.error("Error fetching user from DB:", err);
      }
    };
    if (user?.email) {
      fetchDbUser();
    }
  }, [user?.email, axiosSecure]);

  // Division ও District ডাটা লোড করা
  useEffect(() => {
    const loadGeoData = async () => {
      try {
        const divRes = await fetch("/divisions.json");
        const distRes = await fetch("/districts.json");
        const divJson = await divRes.json();
        const distJson = await distRes.json();

        const divData =
          divJson.find((item) => item.type === "table")?.data || [];
        const distData =
          distJson.find((item) => item.type === "table")?.data || [];

        setDivisions(divData);
        setDistricts(distData);
      } catch (error) {
        console.error("Error loading geo data:", error);
      }
    };
    loadGeoData();
  }, []);

  // Division id থেকে Division name বের করার ফাংশন
  const getDivisionNameById = (id) => {
    const div = divisions.find((d) => String(d.id) === String(id));
    return div ? div.name : "";
  };

  // District filter based on selected division
  const filteredDistricts = districts.filter(
    (d) => String(d.division_id) === String(selectedDivision)
  );

  // POST করার মিউটেশন
  const { mutateAsync } = useMutation({
    mutationFn: async (formData) => {
      const res = await axiosSecure.post("/donation-requests", formData);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["donation-requests"]);
    },
  });

  const onSubmit = async (data) => {
    try {
      // ইউজার ব্লক চেক
      const res = await axiosSecure.get(`/users/${user.email}`);
      if (res.data.status === "blocked") {
        return Swal.fire({
          icon: "error",
          title: "Blocked",
          text: "You are blocked. You cannot create a donation request.",
        });
      }

      // Division name যোগ করছি id এর পরিবর্তে
      const divisionName = getDivisionNameById(data.recipientDivision);

      const requestData = {
        ...data,
        recipientDivision: divisionName,
        status: "pending",
        requesterName: dbUser?.name || user?.displayName || "Unknown",
        requesterEmail: user.email,
      };

      await mutateAsync(requestData);
      reset();

      await Swal.fire({
        icon: "success",
        title: "Request Submitted",
        text: "Your donation request has been successfully submitted!",
        timer: 2000,
        showConfirmButton: false,
      });

      navigate("/dashboard/my-donation-requests");
    } catch (err) {
      console.error("Donation request failed:", err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to submit your donation request. Please try again.",
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 shadow-lg rounded-xl">
      <h2 className="text-xl font-bold mb-4 text-center text-red-600">
        🆕 Create Donation Request
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Requester Info */}
        <input
          {...register("requesterName")}
          defaultValue={dbUser?.name || ""}
          readOnly
          className="input input-bordered w-full"
        />

        <input
          {...register("requesterEmail")}
          defaultValue={user.email}
          readOnly
          className="input input-bordered w-full"
        />

        {/* Recipient Name */}
        <input
          {...register("recipientName")}
          type="text"
          placeholder="Recipient Name"
          className="input input-bordered w-full"
          required
        />

        {/* Recipient Division */}
        <select
          {...register("recipientDivision")}
          className="select select-bordered w-full"
          defaultValue=""
          required
        >
          <option value="" disabled>
            Select Division
          </option>
          {divisions.map((div) => (
            <option key={div.id} value={div.id}>
              {div.name}
            </option>
          ))}
        </select>

        {/* Recipient District */}
        <select
          {...register("recipientDistrict")}
          className="select select-bordered w-full"
          defaultValue=""
          disabled={!selectedDivision}
          required
        >
          <option value="" disabled>
            Select District
          </option>
          {filteredDistricts.map((dist) => (
            <option key={dist.id} value={dist.name}>
              {dist.name}
            </option>
          ))}
        </select>

        {/* Hospital Name */}
        <input
          {...register("hospitalName")}
          type="text"
          placeholder="Hospital Name"
          className="input input-bordered w-full"
          required
        />

        {/* Full Address */}
        <input
          {...register("fullAddress")}
          type="text"
          placeholder="Full Address Line"
          className="input input-bordered w-full"
          required
        />

        {/* Blood Group */}
        <select
          {...register("bloodGroup")}
          className="select select-bordered w-full"
          required
        >
          <option value="" disabled>
            Select Blood Group
          </option>
          {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((group) => (
            <option key={group}>{group}</option>
          ))}
        </select>

        {/* Date */}
        <input
          {...register("donationDate")}
          type="date"
          className="input input-bordered w-full"
          required
        />

        {/* Time */}
        <input
          {...register("donationTime")}
          type="time"
          className="input input-bordered w-full"
          required
        />

        {/* Message */}
        <textarea
          {...register("message")}
          className="textarea textarea-bordered w-full"
          placeholder="Why do you need the blood?"
          rows={4}
          required
        />

        <button type="submit" className="btn bg-red-600 w-full text-white">
          Request
        </button>
      </form>
    </div>
  );
};

export default CreateDonationRequest;
