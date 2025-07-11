import { useEffect, useState } from "react";
import { FaUsers, FaHandHoldingHeart, FaDonate } from "react-icons/fa";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";

const DashboardStats = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [stats, setStats] = useState({ users: 0, donations: 0, funds: 0 });
  const [role, setRole] = useState("");

  useEffect(() => {
    if (user?.email) {
      axiosSecure.get(`/users/${user.email}`).then((res) => {
        setRole(res.data?.role);
      });
    }
  }, [user, axiosSecure]);

  useEffect(() => {
    if (role === "admin") {
      const fetchStats = async () => {
        const [usersRes, donationsRes, fundsRes] = await Promise.all([
          axiosSecure.get("/stats/total-users"),
          axiosSecure.get("/stats/total-donations"),
          axiosSecure.get("/funds/total"),
        ]);
        setStats({
          users: usersRes.data.total,
          donations: donationsRes.data.total,
          funds: fundsRes.data.total,
        });
      };
      fetchStats();
    }
  }, [role, axiosSecure]);

  if (role !== "admin") return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
      <div className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4">
        <FaUsers className="text-4xl text-blue-500" />
        <div>
          <h2 className="text-2xl font-bold">{stats.users}</h2>
          <p className="text-gray-600">Total Donors</p>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4">
        <FaHandHoldingHeart className="text-4xl text-red-500" />
        <div>
          <h2 className="text-2xl font-bold">{stats.donations}</h2>
          <p className="text-gray-600">Donation Requests</p>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4">
        <FaDonate className="text-4xl text-green-500" />
        <div>
          <h2 className="text-2xl font-bold">৳{stats.funds}</h2>
          <p className="text-gray-600">Total Funds</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardStats;
