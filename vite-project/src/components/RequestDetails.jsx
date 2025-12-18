import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import axios from "axios";
import { toast } from "react-toastify";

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
      navigate("/requests"); // go back to request list
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete request");
    } finally {
      setDeleting(false);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500">Loading request details...</p>
      </div>
    );

  if (!request)
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500">No request found</p>
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-xl mt-8">
      <img
        src={request.image}
        alt={request.title}
        className="w-full h-80 object-cover rounded"
      />

      <div className="mt-6">
        <h1 className="text-3xl font-bold text-rose-700">{request.title}</h1>
        <p className="text-gray-700 mt-3">{request.description}</p>

        <div className="mt-4 flex items-center gap-4">
          <span className="font-medium text-gray-600">Status:</span>
          <span
            className={`px-3 py-1 rounded-full text-white font-semibold ${
              request.status === "pending"
                ? "bg-yellow-500"
                : request.status === "in-progress"
                ? "bg-blue-500"
                : "bg-green-500"
            }`}
          >
            {request.status}
          </span>
        </div>

        <p className="text-gray-500 mt-2">
          Created at: {new Date(request.createdAt).toLocaleString()}
        </p>

        <button
          onClick={handleDelete}
          disabled={deleting}
          className="mt-6 bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded font-semibold transition"
        >
          {deleting ? "Deleting..." : "Delete Request"}
        </button>
      </div>
    </div>
  );
};

export default RequestDetails;
