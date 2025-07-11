import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useUserRole from "../../hooks/useUserRole";
import useAuth from "../../hooks/useAuth";

const MyDonationRequests = () => {
  const { user } = useAuth();
  const { role } = useUserRole();
  const axiosSecure = useAxiosSecure();
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [deleteId, setDeleteId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();
  const limit = 5;

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["myDonations", user?.email, statusFilter, page],
    queryFn: async () => {
      const endpoint = role === "admin" ? "/donations" : "/donations/user";
      const params =
        role === "admin"
          ? { status: statusFilter, page, limit }
          : { email: user.email, status: statusFilter, page, limit };

      const res = await axiosSecure.get(endpoint, { params });
      return res.data;
    },
    enabled: !!user?.email,
  });

  const handleDelete = (id) => {
    setDeleteId(id);
    setShowModal(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await axiosSecure.delete(`/donations/${deleteId}`);
      setShowModal(false);
      setDeleteId(null);
      refetch();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const totalPages = Math.ceil((data?.total || 0) / limit);

  return (
    <div className="p-4">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-3">
        <h2 className="text-xl font-semibold text-center sm:text-left">
          {role === "admin" ? "All Donation Requests" : "My Donation Requests"}
        </h2>
        <select
          className="select select-bordered w-full sm:w-64"
          value={statusFilter}
          onChange={(e) => {
            setPage(1);
            setStatusFilter(e.target.value);
          }}
        >
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
          <option value="canceled">Canceled</option>
        </select>
      </div>

      {isLoading ? (
        <div className="flex justify-center mt-10">
          <span className="loading loading-spinner loading-lg text-error"></span>
        </div>
      ) : data?.donations?.length > 0 ? (
        <>
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full min-w-[600px] text-sm">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Recipient</th>
                  <th>Location</th>
                  <th>Blood Group</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.donations.map((donation, index) => (
                  <tr key={donation._id}>
                    <td>{(page - 1) * limit + index + 1}</td>
                    <td>{donation.recipientName}</td>
                    <td>
                      {donation.recipientDistrict}, {donation.recipientDivision}
                    </td>
                    <td>{donation?.bloodGroup}</td>
                    <td>{donation.donationDate}</td>
                    <td>{donation.donationTime}</td>
                    <td className="capitalize">{donation.status}</td>
                    <td className="flex flex-wrap gap-1">
                      <button
                        className="btn btn-xs btn-outline"
                        onClick={() =>
                          navigate(`/dashboard/donation/${donation._id}`)
                        }
                      >
                        View
                      </button>
                      <button
                        className="btn btn-xs btn-outline"
                        onClick={() =>
                          navigate(`/dashboard/edit-donation/${donation._id}`)
                        }
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-xs btn-error btn-outline"
                        onClick={() => handleDelete(donation._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap justify-center mt-6 gap-2">
            {[...Array(totalPages).keys()].map((num) => (
              <button
                key={num}
                onClick={() => setPage(num + 1)}
                className={`btn btn-sm ${
                  page === num + 1 ? "bg-red-500 text-white" : "btn-outline"
                }`}
              >
                {num + 1}
              </button>
            ))}
          </div>
        </>
      ) : (
        <p className="text-center text-gray-500 mt-10">
          No donation requests found.
        </p>
      )}

      {/* Delete Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
          <div className="bg-white p-6 rounded-lg shadow-md w-[90%] max-w-sm">
            <h2 className="text-lg font-semibold mb-4 text-center">
              Are you sure you want to delete this request?
            </h2>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="btn btn-outline"
              >
                Cancel
              </button>
              <button onClick={handleDeleteConfirm} className="btn btn-error">
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyDonationRequests;
