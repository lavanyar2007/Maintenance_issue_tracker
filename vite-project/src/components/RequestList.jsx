import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import { toast } from "react-toastify";

const RequestList = () => {
  const [requests, setRequests] = useState([]);
  const navigate = useNavigate();
  const token = sessionStorage.getItem("token");

  useEffect(() => {
    const fetchRequests = async () => {
      if (!token) return;

      try {
        const res = await axios.get("http://localhost:3000/requests", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        // Show success message from backend
        // toast.success(res.data.message);

        // Filter out completed requests
        const activeRequests = res.data.requests.filter(
          (r) => r.status !== "completed"
        );

        setRequests(activeRequests);
      } catch (err) {
        toast.error(
          err.response?.data?.message || "Failed to load requests"
        );
      }
    };

    fetchRequests();
  }, [token]);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">My Requests</h1>
        <button
          onClick={() => navigate("/requests/new")}
          className="bg-rose-500 text-white px-5 py-2 rounded hover:bg-rose-600 transition"
        >
          + Create Request
        </button>
      </div>

      {requests.length === 0 && (
        <p className="text-gray-500">No active requests</p>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {requests.map((req) => (
          <div
            key={req._id}
            onClick={() => navigate(`/requests/${req._id}`)}
            className="bg-white shadow rounded-xl p-4 cursor-pointer hover:shadow-lg transition"
          >
            <img
              src={req.image}
              alt={req.title}
              className="h-40 w-full object-cover rounded"
            />
            <h2 className="text-xl font-semibold mt-3">{req.title}</h2>
            <p className="text-gray-600 mt-1">{req.description}</p>
            <p className="text-sm mt-2 font-medium">
              Status:{" "}
              <span
                className={`${
                  req.status === "pending"
                    ? "text-yellow-500"
                    : req.status === "in-progress"
                    ? "text-blue-500"
                    : "text-green-500"
                }`}
              >
                {req.status}
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RequestList;
