import { useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import { toast } from "react-toastify";

const RequestForm = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      toast.error("Please select an image");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("image", image);

      const token = sessionStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:3000/requests",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(res.data.message);

      setTitle("");
      setDescription("");
      setImage(null);

      navigate("/requests");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to create request"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
        max-w-2xl mx-auto mt-8 p-6
        bg-cyan-50/80
        backdrop-blur-sm
        border border-cyan-200
        shadow-xl
        rounded-2xl
      "
    >
      <h1 className="text-3xl font-bold mb-6 text-cyan-700 text-center">
        Create Maintenance Request
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Title */}
        <div>
          <label className="block mb-2 font-medium text-cyan-700">
            Title
          </label>
          <input
            type="text"
            placeholder="Enter request title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="
              w-full p-3 rounded-lg
              border border-cyan-300
              bg-white/80
              focus:outline-none
              focus:ring-2 focus:ring-cyan-400
            "
          />
        </div>

        {/* Description */}
        <div>
          <label className="block mb-2 font-medium text-cyan-700">
            Description
          </label>
          <textarea
            placeholder="Describe the issue"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="
              w-full p-3 rounded-lg h-32 resize-none
              border border-cyan-300
              bg-white/80
              focus:outline-none
              focus:ring-2 focus:ring-cyan-400
            "
          />
        </div>

        {/* Image Upload */}
        <div>
          <label className="block mb-2 font-medium text-cyan-700">
            Upload Image
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="
              w-full text-cyan-700
              file:mr-4 file:py-2 file:px-4
              file:rounded-lg
              file:border-0
              file:bg-cyan-100
              file:text-cyan-700
              hover:file:bg-cyan-200
            "
          />
        </div>

        {/* Image Preview */}
        {image && (
          <div>
            <p className="font-medium text-cyan-600 mb-2">
              Image Preview:
            </p>
            <img
              src={URL.createObjectURL(image)}
              alt="Preview"
              className="h-40 w-full object-cover rounded-xl border border-cyan-200"
            />
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className={`
            w-full py-3 rounded-xl font-semibold transition
            flex justify-center items-center
            ${
              loading
                ? "bg-cyan-300 cursor-not-allowed text-white"
                : "bg-cyan-500 hover:bg-cyan-600 text-white shadow-lg"
            }
          `}
        >
          {loading ? "Submitting..." : "Submit Request"}
        </button>
      </form>
    </div>
  );
};

export default RequestForm;
