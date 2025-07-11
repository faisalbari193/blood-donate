// EditDonationRequest.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Swal from "sweetalert2";
const EditDonationRequest = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const res = await axiosSecure.get(`/donation-requests/${id}`);
      setFormData(res.data);
      setLoading(false);
    };
    fetchData();
  }, [id, axiosSecure]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to update this donation request?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, update it!",
    });

    if (result.isConfirmed) {
      try {
        await axiosSecure.put(`/donation-requests/${id}`, formData);

        await Swal.fire({
          title: "Updated!",
          text: "Your donation request has been updated.",
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
        });

        navigate("/dashboard/all-blood-donation-request");
      } catch (error) {
        Swal.fire({
          title: "Error!",
          text: "Failed to update. Please try again.",
          icon: "error",
        });
      }
    }
  };

  if (loading) return <p className="text-center">Loading...</p>;

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Edit Donation Request
      </h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          name="recipientName"
          value={formData.recipientName}
          onChange={handleChange}
          placeholder="Recipient Name"
          className="input input-bordered w-full"
          required
        />
        <input
          name="recipientDivision"
          value={formData.recipientDivision}
          onChange={handleChange}
          placeholder="Division"
          className="input input-bordered w-full"
          required
        />
        <input
          name="recipientDistrict"
          value={formData.recipientDistrict}
          onChange={handleChange}
          placeholder="District"
          className="input input-bordered w-full"
          required
        />
        <input
          name="hospitalName"
          value={formData.hospitalName}
          onChange={handleChange}
          placeholder="Hospital Name"
          className="input input-bordered w-full"
        />
        <input
          name="fullAddress"
          value={formData.fullAddress}
          onChange={handleChange}
          placeholder="Full Address"
          className="input input-bordered w-full"
        />
        <input
          name="bloodGroup"
          value={formData.bloodGroup}
          onChange={handleChange}
          placeholder="Blood Group"
          className="input input-bordered w-full"
          required
        />
        <input
          type="date"
          name="donationDate"
          value={formData.donationDate}
          onChange={handleChange}
          className="input input-bordered w-full"
          required
        />
        <input
          type="time"
          name="donationTime"
          value={formData.donationTime}
          onChange={handleChange}
          className="input input-bordered w-full"
          required
        />
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Message"
          className="textarea textarea-bordered w-full"
        />
        <button type="submit" className="btn btn-error w-full">
          Update Donation Request
        </button>
      </form>
    </div>
  );
};

export default EditDonationRequest;
