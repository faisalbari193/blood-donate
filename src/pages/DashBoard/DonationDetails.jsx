import { useParams, useNavigate } from "react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useUserRole from "../../hooks/useUserRole";
import useAuth from "../../hooks/useAuth";

const DonationDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { role } = useUserRole();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: donation, isLoading } = useQuery({
    queryKey: ["donation", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/donation-requests/${id}`);
      return res.data;
    },
  });

  const { mutateAsync: confirmDonation } = useMutation({
    mutationFn: async () => {
      const res = await axiosSecure.put(`/donation-requests/confirm/${id}`, {
        donorName: user?.displayName,
        donorEmail: user?.email,
      });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["donation", id]);
    },
  });

  if (isLoading) return <p className="text-center">Loading...</p>;
  if (!donation)
    return <p className="text-center text-red-500">No donation data found.</p>;

  return (
    <div className="max-w-xl mx-auto p-4 space-y-4 shadow rounded-xl border">
      <h2 className="text-xl font-bold text-center text-red-600">
        Donation Request Details
      </h2>
      <p>
        <strong>Recipient:</strong> {donation.recipientName}
      </p>
      <p>
        <strong>Division:</strong> {donation.recipientDivision}
      </p>
      <p>
        <strong>District:</strong> {donation.recipientDistrict}
      </p>
      <p>
        <strong>Hospital:</strong> {donation.hospitalName}
      </p>
      <p>
        <strong>Address:</strong> {donation.fullAddress}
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
      <p>
        <strong>Status:</strong> {donation.status}
      </p>
      <p>
        <strong>Message:</strong> {donation.message}
      </p>

      {/* Confirm button only for admin and if pending */}
      {donation.status === "pending" && role === "admin" && (
        <div className="mt-4">
          <button
            className="btn bg-red-500 text-white w-full"
            onClick={async () => {
              const result = await Swal.fire({
                title: "Are you sure?",
                text: "Do you want to confirm this donation?",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#d33",
                cancelButtonColor: "#3085d6",
                confirmButtonText: "Yes, confirm it!",
                cancelButtonText: "No, cancel",
              });

              if (result.isConfirmed) {
                try {
                  await confirmDonation();
                  Swal.fire("Success!", "Donation confirmed!", "success");
                  navigate("/dashboard");
                } catch (err) {
                  Swal.fire("Error", "Something went wrong", "error");
                }
              }
            }}
          >
            ✅ Confirm & Donate
          </button>
        </div>
      )}
    </div>
  );
};

export default DonationDetails;
