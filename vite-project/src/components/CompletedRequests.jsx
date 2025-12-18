import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const CompletedRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompleted = async () => {
      try {
        const res = await axios.get("http://localhost:3000/requests", {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
        });

        // 🔥 FIX IS HERE
        const completed = res.data.requests.filter(
          (r) => r.status === "completed"
        );

        setRequests(completed);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load completed requests");
      } finally {
        setLoading(false);
      }
    };

    fetchCompleted();
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Completed Requests</h1>

      {loading && (
        <p className="text-center text-gray-500">
          Loading completed requests...
        </p>
      )}

      {!loading && requests.length === 0 && (
        <div className="text-center text-gray-500 bg-gray-50 p-6 rounded-lg shadow">
          <p className="text-lg font-medium">No completed requests</p>
        </div>
      )}

      {!loading && requests.length > 0 && (
        <div className="grid md:grid-cols-2 gap-6">
          {requests.map((req) => (
            <div key={req._id} className="bg-white shadow p-4 rounded shadow-lg">
              <img
                src={req.image}
                alt={req.title}
                className="h-40 w-full object-cover rounded"
              />
              <h2 className="text-xl font-semibold mt-3">
                {req.title}
              </h2>
              <p className="text-gray-700 mt-3">{req.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CompletedRequests;
