import React, { useEffect, useState } from "react";
import { getCompanyList } from "../../services/api";
import { useNavigate } from "react-router-dom";

function CompanyList() {
  const [companies, setCompanies] = useState([]);
  const navigate = useNavigate();

  const fetchCompanies = async () => {
    try {
      const res = await getCompanyList({});
      setCompanies(res.data.result.response || []);
    } catch (err) {
      console.error("Error fetching companies", err);
      alert("Failed to fetch company list ❌");
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const handleEdit = (id) => {
    navigate(`/company/edit/${id}`);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this company?")) return;

    try {
      await API.post("/company/delete", { id });
      alert("Company deleted ✅");
      fetchCompanies();
    } catch (err) {
      console.error("Delete failed", err);
      alert("Failed to delete company ❌");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-4">Company List</h2>

      {/* Main container with border */}
      <div className="bg-white border border-gray-700 rounded-lg overflow-hidden">
        {/* Header */}
        <div className="hidden md:grid md:grid-cols-6 bg-gray-300 p-3 font-semibold">
          <div>SL No</div>
          <div>Company Name</div>
          <div>Contact Person</div>
          <div>Contact Email</div>
          <div>Status</div>
          <div>Action</div>
        </div>

        {/* Rows */}
        <div className="flex flex-col divide-y divide-gray-200">
          {companies.length > 0 ? (
            companies.map((company, index) => (
             <div
                key={company.id}
                className={`grid grid-cols-1 md:grid-cols-6 p-3 transition hover:bg-gray-200 ${
                  index % 2 === 0 ? "bg-gray-50" : "bg-gray-100"
                }`}
              >
                <div className="md:block">{index + 1}</div>
                <div>{company.company_name}</div>
                <div>{company.contact_person}</div>
                <div>{company.contact_email}</div>
                <div>{company.status === 1 ? "Active" : "Inactive"}</div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(company.id)}
                    className="bg-blue-600 text-white px-3 py-1 rounded-full hover:bg-blue-700 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(company.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded-full hover:bg-red-700 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center p-4">No companies found.</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CompanyList;
