import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import { toast } from "react-toastify";
import {FaPlus,FaTasks, FaClock,FaHourglassHalf,FaListUl,FaArrowRight,} from "react-icons/fa";


const RequestList = () => {
  const [requests, setRequests] = useState([]);
  const [filter, setFilter] = useState("all");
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

  const filteredRequests =
    filter === "all"
      ? requests
      : requests.filter((r) => r.status === filter);

  const statusBadge = (status) => {
    if (status === "in-progress")
      return "bg-amber-100 text-amber-700";
    if (status === "pending")
      return "bg-sky-100 text-sky-700";
    return "bg-gray-100 text-gray-600";
  };

return (
  <div className="relative min-h-screen bg-gradient-to-br from-cyan-100 via-teal-100 to-sky-100">

    {/* Decorative background blobs */}
    <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-300/20 rounded-full blur-3xl -z-0"></div>
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-sky-300/20 rounded-full blur-3xl -z-0"></div>

    <div className="relative max-w-7xl mx-auto px-6 py-12 z-10">

      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div className="flex items-start gap-4">
          <div className="bg-cyan-500 text-white p-3 rounded-2xl shadow-lg">
            <FaTasks className="text-2xl" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              My Requests
            </h1>
            <p className="text-slate-500 mt-1">
              Manage and track your ongoing maintenance tickets
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate("/requests/new")}
          className="
            flex items-center gap-2
            bg-cyan-500 hover:bg-cyan-600
            text-white px-6 py-3 rounded-xl
            shadow-lg hover:shadow-cyan-500/30
            transition transform hover:-translate-y-0.5
          "
        >
          <FaPlus />
          Create Request
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-4 mb-12">
        {[
          { key: "all", label: "All", icon: <FaListUl /> },
          { key: "in-progress", label: "In Progress", icon: <FaClock /> },
          { key: "pending", label: "Pending", icon: <FaHourglassHalf /> },
        ].map(({ key, label, icon }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`
              flex items-center gap-2
              px-6 py-2 rounded-full text-sm font-medium
              transition-all duration-300
              ${
                filter === key
                  ? "bg-cyan-500 text-white shadow-md scale-105"
                  : "bg-white/70 backdrop-blur text-slate-600 hover:bg-white hover:scale-105"
              }
            `}
          >
            {icon}
            {label}
          </button>
        ))}
      </div>

      {/* Empty State */}
      {filteredRequests.length === 0 && (
        <div className="text-center bg-white/70 backdrop-blur p-10 rounded-3xl shadow-xl">
          <FaTasks className="text-cyan-400 text-5xl mx-auto mb-4" />
          <p className="text-slate-600 text-lg">
            No active requests available
          </p>
        </div>
      )}

      {/* Cards */}
      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-10 ">
        {filteredRequests.map((req) => (
          <div
            key={req._id}
            className="
              bg-white/70 backdrop-blur-xl shadow-xl
              rounded-3xl overflow-hidden
              shadow-md hover:shadow-2xl
              border border-white/40
              transition-all duration-300
              transform hover:-translate-y-2 hover:scale-[1.03]
              group
            "
          >
            {/* Image */}
            <div className="relative overflow-hidden">
              <img
                src={req.image}
                alt={req.title}
                className="
                  h-60 w-full object-cover
                  transition-transform duration-500
                  group-hover:scale-110
                "
              />

              <span
                className={`
                  absolute top-3 right-3
                  px-4 py-1.5 text-xs font-semibold
                  rounded-full backdrop-blur-md
                  flex items-center gap-1
                  ${statusBadge(req.status)}
                `}
              >
                {req.status === "in-progress" ? <FaClock /> : <FaHourglassHalf />}
                {req.status === "in-progress" ? "IN PROGRESS" : "PENDING"}
              </span>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col h-full">
              <h2 className="text-lg font-semibold text-slate-800">
                {req.title}
              </h2>

              <p className="text-slate-600 text-sm mt-2 mb-4">
                {req.description}
              </p>

              {/* Action */}
              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => navigate(`/requests/${req._id}`)}
                  className="
                    text-cyan-600 font-medium text-sm
                    flex items-center gap-2
                    transition-all duration-300
                    hover:text-cyan-700
                    group-hover:translate-x-1 mb-10
                   "
                >
                  View Details
                  <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  </div>
);

};

export default RequestList;
