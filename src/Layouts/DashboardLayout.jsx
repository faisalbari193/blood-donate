import { useEffect, useState } from "react";
import useAxiosSecure from "../hooks/useAxiosSecure";
import useAuth from "../hooks/useAuth";
import { Link, Outlet, useLocation } from "react-router";
import DashboardStats from "../pages/DashBoard/DashboardStats";
import Swal from "sweetalert2";

const DashboardLayout = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [dbUser, setDbUser] = useState(null);
  const [recentRequests, setRecentRequests] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // fetch logged-in user
  useEffect(() => {
    const fetchUser = async () => {
      if (user?.email) {
        const res = await axiosSecure.get(`/users/${user.email}`);
        setDbUser(res.data);
      }
    };
    fetchUser();
  }, [user, axiosSecure]);

  // fetch donor's 3 recent requests
  const fetchRecentRequests = async () => {
    if (dbUser?.email && dbUser.role === "donor") {
      const res = await axiosSecure.get(
        `/donation-requests?email=${dbUser.email}&limit=3`
      );
      setRecentRequests(res.data || []);
    }
  };

  useEffect(() => {
    fetchRecentRequests();
  }, [dbUser, axiosSecure]);

  // handle status change to done or canceled
  const handleStatusUpdate = async (id, newStatus) => {
    const result = await Swal.fire({
      title: `Are you sure you want to mark it as ${newStatus}?`,
      text:
        newStatus === "done"
          ? "This will mark the donation as completed."
          : "This will cancel the donation request.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Yes, ${newStatus}`,
      cancelButtonText: "No, keep as is",
      confirmButtonColor: newStatus === "done" ? "#16a34a" : "#dc2626",
    });

    if (result.isConfirmed) {
      try {
        const res = await axiosSecure.patch(`/donation-requests/${id}/status`, {
          status: newStatus,
        });
        if (res?.data?.modifiedCount > 0) {
          await fetchRecentRequests();
          Swal.fire("Success!", `Donation marked as ${newStatus}.`, "success");
        }
      } catch (error) {
        console.error("Error updating status:", error);
        Swal.fire("Error", "Something went wrong!", "error");
      }
    }
  };

  const isAdminOrVolunteer =
    dbUser?.role === "admin" || dbUser?.role === "volunteer";

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Mobile Toggle Button */}
      <div className="md:hidden bg-red-800 text-white p-3 flex justify-between items-center">
        <span className="font-bold text-lg">Dashboard</span>
        <button
          className="btn btn-sm btn-outline btn-white"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          ☰
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`w-full md:w-64 bg-red-800 text-white p-4 space-y-2 transform transition-transform duration-300 ease-in-out 
        ${sidebarOpen ? "block" : "hidden"} md:block`}
      >
        <ul className="space-y-2">
          <li>
            <Link to="/">
              <span>&#8592;</span> Back
            </Link>
          </li>
          <li>
            <Link to="/dashboard/profile">Profile</Link>
          </li>

          {/* Donor-only Links */}
          {dbUser?.role === "donor" && (
            <>
              <li>
                <Link to="/dashboard/create-donation-request">
                  Create Donation Request
                </Link>
              </li>
              <li>
                <Link to="/dashboard/my-donation-requests">
                  My Donation Requests
                </Link>
              </li>
              <li>
                <Link to="/dashboard/fund">Donate for website</Link>
              </li>
            </>
          )}

          {/* Admin & Volunteer Links */}
          {isAdminOrVolunteer && (
            <>
              <li>
                <Link to="/dashboard/all-user">All Donors</Link>
              </li>
              <li>
                <Link to="/dashboard/all-blood-donation-request">
                  All Donors Request
                </Link>
              </li>
              <li>
                <Link to="/dashboard/content-management">
                  Content Management
                </Link>
              </li>
            </>
          )}
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4">
        {location.pathname === "/dashboard" && dbUser && (
          <>
            <h2 className="text-xl font-semibold mb-4 text-center">
              Welcome, {dbUser.name || dbUser.displayName} to the Dashboard!
            </h2>

            <DashboardStats />

            {/* Donor recent requests */}
            {dbUser.role === "donor" && recentRequests.length > 0 && (
              <div className="mb-8 overflow-x-auto">
                <h3 className="text-lg font-semibold mb-2">
                  Your Recent Donation Requests
                </h3>
                <table className="table w-full">
                  <thead>
                    <tr>
                      <th>Recipient</th>
                      <th>Location</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Blood</th>
                      <th>Status</th>
                      <th>Actions</th>
                      <th>Donor Info</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentRequests.map((req) => (
                      <tr key={req._id}>
                        <td>{req.recipientName}</td>
                        <td>
                          {req.recipientDistrict}, {req.recipientDivision}
                        </td>
                        <td>{req.donationDate}</td>
                        <td>{req.donationTime}</td>
                        <td>{req.bloodGroup}</td>
                        <td className="capitalize">{req.status}</td>
                        <td>
                          {req.status === "inprogress" && (
                            <div className="flex gap-2">
                              <button
                                onClick={() =>
                                  handleStatusUpdate(req._id, "done")
                                }
                                className="btn btn-xs btn-success"
                              >
                                Done
                              </button>
                              <button
                                onClick={() =>
                                  handleStatusUpdate(req._id, "canceled")
                                }
                                className="btn btn-xs btn-error"
                              >
                                Cancel
                              </button>
                            </div>
                          )}
                        </td>
                        <td>
                          {req.status === "inprogress" && (
                            <div className="text-sm">
                              <p>{dbUser?.name}</p>
                              <p>{dbUser?.email}</p>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="mt-4 text-center">
                  <Link
                    to="/dashboard/my-donation-requests"
                    className="btn btn-outline btn-error"
                  >
                    View My All Requests
                  </Link>
                </div>
              </div>
            )}
          </>
        )}
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
