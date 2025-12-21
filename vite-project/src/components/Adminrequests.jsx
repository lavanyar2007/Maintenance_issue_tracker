import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const AdminRequests = () => {
  const [requests, setRequests] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);
  const [staffList, setStaffList] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await axios.get("http://localhost:3000/requests/all", {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
        });
        setRequests(res.data.requests || []);
        setFilteredRequests(res.data.requests || []);
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to fetch requests");
      }
    };

    const fetchStaff = async () => {
      try {
        const res = await axios.get("http://localhost:3000/auth?role=staff", {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
        });
        setStaffList(res.data.users || []);
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to fetch staff list");
      }
    };

    fetchRequests();
    fetchStaff();
  }, []);

  useEffect(() => {
    if (!statusFilter) setFilteredRequests(requests);
    else setFilteredRequests(requests.filter((r) => r.status === statusFilter));
  }, [statusFilter, requests]);

  const handleAssign = async (requestId, staffId) => {
    try {
      const res = await axios.put(
        `http://localhost:3000/requests/assign/${requestId}`,
        { staffId },
        {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
        }
      );
      toast.success(res.data.message);

      setRequests((prev) =>
        prev.map((r) =>
          r._id === requestId
            ? { ...r, assignedTo: res.data.request.assignedTo }
            : r
        )
      );
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to assign request");
    }
  };

  return (
    <div
      className="relative min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/bg5.jpg')" }}
    >
      {/* ONLY overlay added */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

      {/* ORIGINAL CONTENT — NOT MODIFIED */}
      <div className="relative max-w-7xl mx-auto p-6 z-10">
        {/* Title */}
        <h1 className="text-4xl font-bold mb-6 text-white font-sans-serif">
          All Requests
        </h1>

        {/* Filter */}
        <div className="mb-6 flex items-center gap-4">
          <label className="font-medium text-white">
            Filter by Status:
          </label>

          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="
                appearance-none
                bg-cyan-50
                border border-cyan-300
                rounded-xl
                px-4 py-2 pr-10
                text-cyan-700
                focus:outline-none
                focus:ring-2 focus:ring-cyan-400
              "
            >
              <option value="">All</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>

            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-cyan-400 pointer-events-none">
              ▼
            </span>
          </div>
        </div>

        {filteredRequests.length === 0 ? (
          <p className="text-white text-2xl text-center py-10">
            No requests found.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredRequests.map((req) => (
              <div
                key={req._id}
                className="
                  bg-white/90
                  border border-cyan-200
                  backdrop-blur
                  shadow-lg
                  rounded-2xl
                  overflow-hidden
                  hover:shadow-2xl
                  hover:scale-[1.02]
                  transition
                "
              >
                <img
                  src={req.image}
                  alt={req.title}
                  className="h-48 w-full object-cover"
                />

                <div className="p-4">
                  <h2 className="text-xl font-bold text-black">
                    {req.title}
                  </h2>

                  <p className="text-gray-600 mt-4">
                    {req.description}
                  </p>

                  <p className="mt-3">
                    Status:{" "}
                    <span
                      className={`px-3 py-1 rounded-full text-white text-sm font-semibold ${
                        req.status === "completed"
                          ? "bg-teal-500"
                          : req.status === "in-progress"
                          ? "bg-cyan-600"
                          : "bg-cyan-400"
                      }`}
                    >
                      {req.status}
                    </span>
                  </p>

                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-cyan-700 font-medium">
                      Assign to:
                    </span>

                    <select
                      value={req.assignedTo?._id || ""}
                      onChange={(e) =>
                        handleAssign(req._id, e.target.value)
                      }
                      className="
                        bg-white
                        border border-cyan-300
                        rounded-lg
                        px-3 py-1
                        text-cyan-700
                        focus:outline-none
                        focus:ring-2 focus:ring-cyan-400
                      "
                    >
                      <option value="">Select Staff</option>
                      {staffList.map((staff) => (
                        <option key={staff._id} value={staff._id}>
                          {staff.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminRequests;
 