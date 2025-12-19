import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  FaCheckCircle,
  FaClipboardCheck,
  FaTools,
  FaSmileBeam,
} from "react-icons/fa";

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

        const completed = res.data.requests.filter(
          (r) => r.status === "completed"
        );

        setRequests(completed);
      } catch (err) {
        toast.error("Failed to load completed requests");
      } finally {
        setLoading(false);
      }
    };

    fetchCompleted();
  }, []);

return (
  <div
    className="
      relative min-h-screen
      bg-[url('/bg3.jpg')]
      bg-cover bg-center bg-fixed p-20
    "
  >
   
    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

    
    <div className="relative max-w-7xl mx-auto px-6 pt-12">

      {/* 🔥 TOP SUMMARY SECTION */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">

        {/* LEFT – TOTAL COMPLETED */}
        <div
          className="
            bg-gradient-to-br from-cyan-600/90 to-cyan-700/90
            backdrop-blur-xl
            rounded-3xl p-8 text-white
            shadow-2xl
            border border-white/20
            transform transition-all duration-300
            hover:scale-[1.02]
          "
        >
          <div className="flex items-center gap-3 mb-6">
            <FaClipboardCheck className="text-4xl animate-bounce" />
            <h2 className="text-2xl font-bold">
              Completed Requests
            </h2>
          </div>

          <div className="text-6xl font-extrabold mb-4 drop-shadow-lg">
            {requests.length}
          </div>

          <p className="text-cyan-100 text-lg mb-6">
            Maintenance issues successfully resolved
          </p>

          <div className="flex gap-6 text-sm">
            <div className="flex items-center gap-2">
              <FaCheckCircle />
              Verified Fix
            </div>
            <div className="flex items-center gap-2">
              <FaTools />
              Expert Service
            </div>
            <div className="flex items-center gap-2">
              <FaSmileBeam />
              Happy Users
            </div>
          </div>
        </div>

        {/* RIGHT – ABOUT WEBSITE */}
        <div
          className="
            bg-white/20 backdrop-blur-xl
            rounded-3xl shadow-2xl
            border border-white/30
            overflow-hidden
            flex flex-col md:flex-row
            transition hover:shadow-cyan-500/20
          "
        >
          <img
            src="/bg2.jpg"
            alt="Maintenance Team"
            className="
              md:w-1/2 h-64 md:h-auto
              object-cover
              transition-transform duration-700
              hover:scale-110
            "
          />

          <div className="p-6 flex flex-col justify-center text-white">
            <h3 className="text-2xl font-bold mb-3">
              Who We Are
            </h3>
            <p className="text-white/90 leading-relaxed">
              Our Maintenance Tracker helps users raise issues,
              track progress, and get problems resolved efficiently.
              We focus on transparency, speed, and quality service
              to ensure a smooth experience from start to finish.
            </p>
          </div>
        </div>
      </div>

      {/* PAGE TITLE */}
      <div className="flex items-center gap-3 mb-8 text-white">
        <FaClipboardCheck className="text-cyan-300 text-3xl" />
        <h1 className="text-3xl font-bold drop-shadow">
          Completed Requests
        </h1>
      </div>

      {/* LOADING */}
      {loading && (
        <p className="text-center text-cyan-200 animate-pulse">
          Loading completed requests...
        </p>
      )}

      {/* EMPTY STATE */}
      {!loading && requests.length === 0 && (
        <div
          className="
            text-center
            bg-white/20 backdrop-blur-xl
            p-10 rounded-3xl
            shadow-xl
            border border-white/30
            text-white
          "
        >
          <FaCheckCircle className="text-cyan-300 text-5xl mx-auto mb-4" />
          <p className="text-xl font-semibold">
            No completed requests yet
          </p>
        </div>
      )}

      {/* COMPLETED CARDS */}
      {!loading && requests.length > 0 && (
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {requests.map((req) => (
            <div
              key={req._id}
              className="
                bg-white/20 backdrop-blur-xl
                rounded-3xl overflow-hidden
                shadow-lg hover:shadow-2xl
                border border-white/30
                transition-all duration-300
                transform hover:-translate-y-2 hover:scale-[1.03]
              "
            >
              <img
                src={req.image}
                alt={req.title}
                className="h-44 w-full object-cover"
              />

              <div className="p-5 text-white">
                <h2 className="text-lg font-semibold">
                  {req.title}
                </h2>

                <p className="text-white/80 text-sm mt-2 line-clamp-3">
                  {req.description}
                </p>

                <div className="mt-4 flex items-center gap-2 text-emerald-300 text-sm font-medium">
                  <FaCheckCircle />
                  Successfully Resolved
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

export default CompletedRequests;
