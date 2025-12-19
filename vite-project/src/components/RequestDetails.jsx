import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import axios from "axios";
import { toast } from "react-toastify";
import {
  FaClock,
  FaHourglassHalf,
  FaCheckCircle,
  FaTrash,
  FaCalendarAlt,
  FaArrowLeft,
} from "react-icons/fa";

const RequestDetails = () => {
  const { id } = useParams();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`http://localhost:3000/requests/${id}`, {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
        });
        setRequest(res.data.request || res.data);
      } catch (err) {
        toast.error(err.response?.data?.message || "Request not found");
      } finally {
        setLoading(false);
      }
    };

    fetchRequest();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this request?")) return;

    try {
      setDeleting(true);
      const token = sessionStorage.getItem("token");

      await axios.delete(`http://localhost:3000/requests/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success("Request deleted successfully");
      navigate("/requests");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete request");
    } finally {
      setDeleting(false);
    }
  };

  const statusConfig = {
    pending: {
      color: "bg-amber-500",
      icon: <FaHourglassHalf />,
      label: "Pending",
    },
    "in-progress": {
      color: "bg-cyan-500",
      icon: <FaClock />,
      label: "In Progress",
    },
    completed: {
      color: "bg-emerald-500",
      icon: <FaCheckCircle />,
      label: "Completed",
    },
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-cyan-600 animate-pulse">
          Loading request details...
        </p>
      </div>
    );

  if (!request)
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-cyan-600">No request found</p>
      </div>
    );

  const status = statusConfig[request.status];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-sky-100 py-12 px-4">

      {/* Back button */}
      <div className="max-w-4xl mx-auto mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-cyan-600 hover:text-cyan-700 transition"
        >
          <FaArrowLeft />
          Back
        </button>
      </div>

      {/* Main Card */}
      <div
        className="
          max-w-4xl mx-auto
          bg-white/70 backdrop-blur-xl
          border border-white/40
          rounded-3xl shadow-2xl
          overflow-hidden
          animate-fadeIn
        "
      >
        {/* Image */}
        <div className="relative group overflow-hidden">
          <img
            src={request.image}
            alt={request.title}
            className="
              w-full h-100 object-cover
              transition-transform duration-700
              group-hover:scale-110
            "
          />

          {/* Status badge */}
          <div
            className={`
              absolute top-5 right-5
              ${status.color}
              text-white px-4 py-2
              rounded-full text-sm font-semibold
              flex items-center gap-2
              shadow-lg
              animate-pulse
            `}
          >
            {status.icon}
            {status.label}
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">

          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
            {request.title}
          </h1>

          <p className="text-slate-600 leading-relaxed text-lg">
            {request.description}
          </p>

          {/* Meta */}
          <div className="flex items-center gap-3 text-slate-500 text-sm">
            <FaCalendarAlt />
            Created on{" "}
            {new Date(request.createdAt).toLocaleString()}
          </div>

          {/* Divider */}
          <div className="h-px bg-slate-200 my-6"></div>

          {/* Actions */}
          <div className="flex justify-end">
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="
                flex items-center gap-2
                bg-red-500 hover:bg-red-600
                text-white px-6 py-3 rounded-xl
                font-semibold
                shadow-lg hover:shadow-red-500/40
                transition-all duration-300
                transform hover:-translate-y-0.5
                disabled:opacity-70
              "
            >
              <FaTrash />
              {deleting ? "Deleting..." : "Delete Request"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RequestDetails;
