import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useUserRole from "../../hooks/useUserRole";

const AllBloodDonationRequests = () => {
  const axiosSecure = useAxiosSecure();
  const { role } = useUserRole(); // ✅ Get user role
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [deleteId, setDeleteId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();
  const limit = 5;

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["allDonations", statusFilter, page],
    queryFn: async () => {
      const res = await axiosSecure.get("/donations/all", {
        params: { status: statusFilter, page, limit },
      });
      return res.data;
    },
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
      <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
        <h2 className="text-xl font-semibold">All Donation Requests</h2>
        <select
          className="select select-bordered"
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
        <p className="text-center">Loading...</p>
      ) : data?.donations?.length > 0 ? (
        <>
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Recipient</th>
                  <th>Donor</th>
                  <th>Location</th>
                  <th>Blood</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.donations.map((donation, idx) => (
                  <tr key={donation._id}>
                    <td>{(page - 1) * limit + idx + 1}</td>
                    <td>{donation.recipientName}</td>
                    <td>{donation.donorName || "N/A"}</td>
                    <td>
                      {donation.recipientDistrict}, {donation.recipientDivision}
                    </td>
                    <td>{donation.bloodGroup}</td>
                    <td>{donation.donationDate}</td>
                    <td>{donation.donationTime}</td>
                    <td className="capitalize">{donation.status}</td>
                    <td className="flex gap-1 flex-wrap">
                      {/* ✅ Admin can view/edit/delete */}
                      {role === "admin" && (
                        <>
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
                              navigate(
                                `/dashboard/edit-donation/${donation._id}`
                              )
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
                        </>
                      )}

                      {/* ✅ Volunteer can only edit */}
                      {role === "volunteer" && (
                        <button
                          className="btn btn-xs btn-outline"
                          onClick={() =>
                            navigate(`/dashboard/edit-donation/${donation._id}`)
                          }
                        >
                          Edit
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-center mt-4 gap-2">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`btn btn-sm ${
                  page === i + 1 ? "bg-red-500 text-white" : "btn-outline"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </>
      ) : (
        <p className="text-center text-gray-500 mt-10">
          No donation requests found.
        </p>
      )}

      {/* Delete Modal */}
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

export default AllBloodDonationRequests;
