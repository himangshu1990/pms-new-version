import React, { useState } from "react";
import { addCompany } from "../../services/api"; // Use API function
import { useNavigate } from "react-router-dom";

function CompanyAdd() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    company_name: "",
    company_details: "",
    company_gst: "",
    company_address: "",
    contact_person: "",
    contact_number: "",
    contact_email: "",
    status: "1",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await addCompany(formData); // Call API function
      alert(res.data.message || "Company added successfully ✅");
      navigate("/company/list"); // redirect to company list page
    } catch (err) {
      console.error("Error adding company", err);
      alert("Failed to add company ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-2xl p-6 border border-gray-200 w-full max-w-lg"
      >
        <h2 className="text-lg font-semibold text-center mb-6">
          Add Company
        </h2>

        {Object.entries(formData).map(([key, value]) => {
          if (key === "status") {
            return (
              <div className="mb-4" key={key}>
                <label className="block text-gray-700 font-medium mb-2">
                  Status
                </label>
                <select
                  name="status"
                  value={value}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200 focus:outline-none"
                >
                  <option value="1">Active</option>
                  <option value="0">Inactive</option>
                </select>
              </div>
            );
          }

          return (
            <div className="mb-4" key={key}>
              <label className="block text-gray-700 font-medium mb-2">
                {key.replace("_", " ").toUpperCase()}
              </label>
              <input
                type={key.includes("email") ? "email" : "text"}
                name={key}
                value={value}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-200 focus:outline-none"
                required
              />
            </div>
          );
        })}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Saving..." : "Add Company"}
        </button>
      </form>
    </div>
  );
}

export default CompanyAdd;
