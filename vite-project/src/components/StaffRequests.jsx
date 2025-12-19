import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  FaClipboardList,
  FaHourglassHalf,
  FaClock,
  FaCheckCircle,
  FaTools,
} from "react-icons/fa";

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
        toast.error(
          err.response?.data?.message || "Failed to fetch assigned requests"
        );
      }
    };

    fetchAssignedRequests();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      const res = await axios.put(
        `http://localhost:3000/requests/update/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
        }
      );
      toast.success(res.data.message);
      setRequests((prev) =>
        prev.map((r) => (r._id === id ? { ...r, status } : r))
      );
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to update status"
      );
    }
  };

  /* UI-only stats */
  const pending = requests.filter(r => r.status === "pending").length;
  const inProgress = requests.filter(r => r.status === "in-progress").length;
  const completed = requests.filter(r => r.status === "completed").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-sky-100 px-6 py-12">

      {/* 🔥 TOP BIG STATS CONTAINER */}
      <div
        className="
          max-w-6xl mx-auto mb-16
          bg-[url('/bg2.jpg')] bg-cover bg-center
          rounded-[2.5rem]
          border-2 border-cyan-400/70
          shadow-[0_20px_60px_rgba(0,0,0,0.25)]
          relative overflow-hidden
          min-h-[320px]
          flex items-center
        "
      >
        {/* overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/50 to-cyan-800/30 backdrop-blur-md"></div>

        {/* soft glow ring */}
        <div className="absolute inset-0 rounded-[2.5rem] ring-2 ring-cyan-300/20"></div>

        {/* decorative floating icons */}
        <FaTools className="absolute top-6 left-6 text-cyan-200/30 text-6xl rotate-12" />
        <FaClipboardList className="absolute bottom-6 right-8 text-cyan-200/30 text-6xl -rotate-12" />

        {/* inner content */}
        <div className="relative grid md:grid-cols-4 gap-8 p-10 w-full">

          <GlassStatCard
            icon={<FaClipboardList />}
            label="Total Requests"
            value={requests.length}
          />
          <GlassStatCard
            icon={<FaHourglassHalf />}
            label="Pending"
            value={pending}
          />
          <GlassStatCard
            icon={<FaClock />}
            label="In Progress"
            value={inProgress}
          />
          <GlassStatCard
            icon={<FaCheckCircle />}
            label="Completed"
            value={completed}
          />

        </div>
      </div>

      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8 flex items-center gap-3">
        <FaTools className="text-cyan-600 text-3xl" />
        <h1 className="text-3xl font-bold text-slate-800">
          Assigned Requests
        </h1>
      </div>

      {requests.length === 0 && (
        <p className="text-center text-cyan-600">
          No requests assigned to you.
        </p>
      )}

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        {requests.map((req) => (
          <div
            key={req._id}
            className="
              bg-white/70 backdrop-blur-xl
              border border-white/40
              rounded-3xl p-5
              shadow-lg hover:shadow-2xl
              transition-all duration-300
              transform hover:-translate-y-2 hover:scale-[1.02]
            "
          >
            <img
              src={req.image}
              alt={req.title}
              className="h-60 w-full object-cover rounded-2xl"
            />

            <h2 className="text-xl font-semibold mt-4 text-slate-800">
              {req.title}
            </h2>

            <p className="mt-2 text-slate-600">
              {req.description}
            </p>

            {/* Status Buttons */}
            <div className="mt-5 flex gap-3 flex-wrap">
              {["pending", "in-progress", "completed"].map((s) => (
                <button
                  key={s}
                  onClick={() => handleStatusChange(req._id, s)}
                  className={`
                    flex items-center gap-2
                    px-4 py-1.5 rounded-full text-sm font-semibold
                    transition-all duration-300
                    ${
                      req.status === s
                        ? s === "pending"
                          ? "bg-amber-500 text-white"
                          : s === "in-progress"
                          ? "bg-cyan-600 text-white"
                          : "bg-emerald-500 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }
                  `}
                >
                  {s === "pending" && <FaHourglassHalf />}
                  {s === "in-progress" && <FaClock />}
                  {s === "completed" && <FaCheckCircle />}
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

/* 🔹 Glass stat card */
const GlassStatCard = ({ icon, label, value }) => (
  <div
    className="
      bg-white/80 backdrop-blur-xl
      border border-white/60
      rounded-3xl p-6
      shadow-xl
      flex flex-col gap-2
      transition-transform duration-300
      hover:scale-[1.08]
    "
  >
    <div className="text-cyan-600 text-3xl">{icon}</div>
    <p className="text-slate-600 text-sm">{label}</p>
    <p className="text-4xl font-bold text-slate-800">{value}</p>
  </div>
);

export default StaffRequests;
