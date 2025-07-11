import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useUserRole from "../../hooks/useUserRole";

const AllUsers = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");

  const { role: currentUserRole } = useUserRole();

  const { data = {}, isLoading } = useQuery({
    queryKey: ["users", page, status, currentUserRole],
    queryFn: async () => {
      let query = `/users?page=${page}&limit=10`;

      if (status) query += `&status=${status}`;
      if (currentUserRole === "volunteer") query += `&role=donor`;

      const res = await axiosSecure.get(query);
      return res.data;
    },
    enabled: !!currentUserRole,
  });

  const users = data.users || [];
  const total = data.total || 0;
  const totalPages = Math.ceil(total / 10);

  const statusMutation = useMutation({
    mutationFn: ({ id, status }) =>
      axiosSecure.patch(`/users/${id}/status`, { status }),
    onSuccess: () => queryClient.invalidateQueries(["users"]),
  });

  const roleMutation = useMutation({
    mutationFn: ({ id, role }) =>
      axiosSecure.patch(`/users/${id}/role`, { role }),
    onSuccess: () => queryClient.invalidateQueries(["users"]),
  });

  const handleStatusChange = (id, currentStatus) => {
    const newStatus = currentStatus === "active" ? "blocked" : "active";
    statusMutation.mutate({ id, status: newStatus });
  };

  const handleRoleChange = (id, newRole) => {
    roleMutation.mutate({ id, role: newRole });
  };

  if (isLoading) return <p className="text-center mt-6">Loading...</p>;

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-4 items-center">
        <h2 className="text-xl font-bold text-center md:text-left">
          All Users
        </h2>
        <select
          className="select select-bordered w-full md:w-48"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All</option>
          <option value="active">Active</option>
          <option value="blocked">Blocked</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>Avatar</th>
              <th>Email</th>
              <th>Name</th>
              <th>Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>
                  <img
                    src={user.avatar || "/avatar.png"}
                    className="w-10 h-10 rounded-full object-cover"
                    alt="avatar"
                  />
                </td>
                <td className="break-all">{user.email}</td>
                <td>{user.name || "N/A"}</td>
                <td className="capitalize">{user.role}</td>
                <td className="capitalize">{user.status}</td>
                <td className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleStatusChange(user._id, user.status)}
                    className={`btn btn-xs ${
                      user.status === "active" ? "btn-warning" : "btn-success"
                    }`}
                  >
                    {user.status === "active" ? "Block" : "Unblock"}
                  </button>

                  {currentUserRole === "admin" && (
                    <>
                      {user.role !== "volunteer" && (
                        <button
                          onClick={() =>
                            handleRoleChange(user._id, "volunteer")
                          }
                          className="btn btn-xs btn-info"
                        >
                          Make Volunteer
                        </button>
                      )}
                      {user.role !== "admin" && (
                        <button
                          onClick={() => handleRoleChange(user._id, "admin")}
                          className="btn btn-xs btn-error"
                        >
                          Make Admin
                        </button>
                      )}
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-center flex-wrap gap-2 mt-6">
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            className={`btn btn-sm ${
              page === i + 1 ? "btn-error" : "btn-outline"
            }`}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AllUsers;
