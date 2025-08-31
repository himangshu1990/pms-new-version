import React, { useEffect, useState } from "react";
import { getProjectReport } from "../../services/api";

function Dashboard() {
  const [reportData, setReportData] = useState([]);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await getProjectReport();
      setReportData(res.data.result.response);
    } catch (err) {
      console.error("Error fetching dashboard", err);
    }
  };

  return (
    <>
      <h2 className="text-lg font-semibold mb-4">Project Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reportData.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-2xl p-4 border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-800">
              {item.name}
            </h2>
            <p className="text-gray-600">
              Projects:{" "}
              <span className="font-bold text-blue-600">
                {item.project_count}
              </span>
            </p>
            {item.project_amount_with_gst && (
              <p className="text-gray-600">
                Amount (with GST):{" "}
                <span className="font-bold text-green-600">
                  ₹{parseFloat(item.project_amount_with_gst).toLocaleString()}
                </span>
              </p>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

export default Dashboard;
