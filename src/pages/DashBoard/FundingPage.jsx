import CheckoutForm from "./CheckoutForm";
import useUserRole from "../../hooks/useUserRole";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";

// public key
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const FundingPage = () => {
  const { role, isLoading } = useUserRole();

  if (isLoading) return <p className="text-center">Loading...</p>;
  if (role !== "donor")
    return <p className="text-center text-red-500">Access Denied</p>;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold text-center mb-4">Give a Fund</h2>
      <Elements stripe={stripePromise}>
        <CheckoutForm />
      </Elements>
    </div>
  );
};

export default FundingPage;
