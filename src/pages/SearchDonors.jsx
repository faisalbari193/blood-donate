import { useState } from "react";
import useAxiosSecure from "../hooks/useAxiosSecure";

const SearchDonors = () => {
  const axiosSecure = useAxiosSecure();
  const [formData, setFormData] = useState({
    bloodGroup: "",
    division: "",
    district: "",
  });
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axiosSecure.get("/donors/search", {
        params: formData,
      });
      setDonors(res.data);
    } catch (err) {
      console.error("Search failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-semibold mb-4 text-center">Search Donors</h2>

      <form
        onSubmit={handleSearch}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"
      >
        <select
          name="bloodGroup"
          value={formData.bloodGroup}
          onChange={handleChange}
          className="select select-bordered"
          required
        >
          <option value="">Select Blood Group</option>
          {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((group) => (
            <option key={group} value={group}>
              {group}
            </option>
          ))}
        </select>

        <input
          type="text"
          name="division"
          placeholder="Division"
          className="input input-bordered"
          value={formData.division}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="district"
          placeholder="District"
          className="input input-bordered"
          value={formData.district}
          onChange={handleChange}
          required
        />

        <button type="submit" className="btn btn-error md:col-span-3">
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {donors.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-4">
          {donors.map((donor) => (
            <div
              key={donor._id}
              className="card bg-base-100 shadow border p-4 space-y-2"
            >
              <h3 className="text-lg font-semibold">{donor.name}</h3>
              <p>
                <strong>Email:</strong> {donor.email}
              </p>
              <p>
                <strong>Blood:</strong> {donor.blood}
              </p>
              <p>
                <strong>Location:</strong> {donor.district}, {donor.division}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">No donors found.</p>
      )}
    </div>
  );
};

export default SearchDonors;
