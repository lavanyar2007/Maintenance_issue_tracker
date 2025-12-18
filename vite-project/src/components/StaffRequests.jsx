import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const StaffRequests = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const fetchAssignedRequests = async () => {
      try {
        const res = await axios.get("http://localhost:3000/requests/assigned", {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
        });
        setRequests(res.data.requests || []);
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to fetch assigned requests");
      }
    };

    fetchAssignedRequests();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      const res = await axios.put(`http://localhost:3000/requests/update/${id}`, { status }, {
        headers: { Authorization: `Bearer ${sessionStorage.getItem("token")}` }
      });
      toast.success(res.data.message);
      setRequests((prev) =>
        prev.map((r) => (r._id === id ? { ...r, status } : r))
      );
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update status");
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Assigned Requests</h1>
      {requests.length === 0 && <p className="text-gray-500">No requests assigned to you.</p>}

      <div className="grid md:grid-cols-2 gap-6">
        {requests.map((req) => (
          <div key={req._id} className="bg-white shadow p-4 rounded">
            <img src={req.image} className="h-40 w-full object-cover rounded" />
            <h2 className="text-xl font-semibold mt-3">{req.title}</h2>
            <p className="mt-1">{req.description}</p>
            <div className="mt-2 flex gap-2">
              {["pending","in-progress","completed"].map((s) => (
                <button
                  key={s}
                  onClick={() => handleStatusChange(req._id, s)}
                  className={`px-2 py-1 rounded text-white font-semibold ${
                    req.status === s
                      ? s==="pending"? "bg-yellow-500": s==="in-progress"? "bg-blue-500": "bg-green-500"
                      : "bg-gray-400 hover:bg-gray-500"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StaffRequests;
