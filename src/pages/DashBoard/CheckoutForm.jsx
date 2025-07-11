import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import { useNavigate } from "react-router"; // ✅ added

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const navigate = useNavigate(); // ✅ added

  const [amount, setAmount] = useState(40);
  const [clientSecret, setClientSecret] = useState("");
  const [userInfo, setUserInfo] = useState(null);

  // ✅ Fetch user info from MongoDB
  useEffect(() => {
    if (user?.email) {
      axiosSecure.get(`/users/${user.email}`).then((res) => {
        setUserInfo(res.data);
      });
    }
  }, [user?.email, axiosSecure]);

  // ✅ Get clientSecret when amount changes
  useEffect(() => {
    if (amount > 0) {
      axiosSecure.post("/create-payment-intent", { amount }).then((res) => {
        setClientSecret(res.data.clientSecret);
      });
    }
  }, [amount, axiosSecure]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);
    if (!card) {
      toast.error("Card info is missing");
      return;
    }

    const { error } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (error) {
      toast.error(error.message);
      return;
    }

    const { paymentIntent, error: confirmError } =
      await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card,
          billing_details: {
            name: userInfo?.name || user?.displayName || "Anonymous",
            email: user?.email || "unknown@example.com",
          },
        },
      });

    if (confirmError) {
      toast.error(confirmError.message);
      return;
    }

    if (paymentIntent.status === "succeeded") {
      const fundingData = {
        name: userInfo?.name || user?.displayName || "Anonymous",
        email: user?.email,
        amount,
        date: new Date(),
        transactionId: paymentIntent.id,
      };

      await axiosSecure.post("/funds", fundingData);

      // ✅ SweetAlert2 success message
      Swal.fire({
        icon: "success",
        title: "Thank you for your donation!",
        text: `We’ve received ৳${amount} from you.`,
        confirmButtonColor: "#3085d6",
      }).then(() => {
        navigate("/dashboard"); // ✅ Redirect to dashboard after alert confirmation
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 max-w-md mx-auto p-4 border rounded-lg shadow"
    >
      <label className="block font-semibold">
        Enter Amount (৳):
        <input
          type="number"
          min={1}
          className="input input-bordered w-full mt-1"
          value={amount}
          onChange={(e) => setAmount(parseInt(e.target.value))}
          required
        />
      </label>

      <div className="p-4 border rounded bg-white">
        <CardElement options={{ style: { base: { fontSize: "16px" } } }} />
      </div>

      <button
        type="submit"
        disabled={!stripe || !clientSecret}
        className="btn btn-primary w-full"
      >
        Pay Now
      </button>
    </form>
  );
};

export default CheckoutForm;
