import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import useAxiosSecure from "../hooks/useAxiosSecure";

const PublicDonations = () => {
  const axiosSecure = useAxiosSecure();

  const { data: donations = [], isLoading } = useQuery({
    queryKey: ["publicDonations"],
    queryFn: async () => {
      const res = await axiosSecure.get("/donation-requests/public");
      return res.data;
    },
  });

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h2 className="text-xl font-bold text-center mb-6 text-red-600">
        🔴 All Pending Donation Requests
      </h2>

      {isLoading ? (
        <p className="text-center">Loading...</p>
      ) : donations.length === 0 ? (
        <p className="text-center text-gray-500">No pending requests found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {donations.map((donation) => (
            <div
              key={donation._id}
              className="border rounded-xl shadow p-4 space-y-2"
            >
              <h3 className="font-bold text-lg">{donation.recipientName}</h3>
              <p>
                <strong>Location:</strong> {donation.recipientDistrict},{" "}
                {donation.recipientDivision}
              </p>
              <p>
                <strong>Blood Group:</strong> {donation.bloodGroup}
              </p>
              <p>
                <strong>Date:</strong> {donation.donationDate}
              </p>
              <p>
                <strong>Time:</strong> {donation.donationTime}
              </p>
              <Link
                to={`/dashboard/donation/${donation._id}`}
                className="btn btn-sm bg-red-500 text-white"
              >
                View
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PublicDonations;
