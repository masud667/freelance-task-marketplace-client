import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useLoaderData, useNavigate } from "react-router";

const UpdateTaskModal = ({ onClose, onUpdate }) => {
  const task = useLoaderData();
  const {
    title,
    budget,
    category,
    description,
    deadline,
    _id,
    userName,
    userEmail,
  } = task || {};

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    deadline: "",
    budget: "",
    category: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (task) {
      setFormData({
        title: title || "",
        description: description || "",
        deadline: deadline ? deadline.split("T")[0] : "",
        budget: budget || "",
        category: category || "",
      });
    }
  }, [task, title, description, deadline, budget, category]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch(`https://freelance-task-site-server.vercel.app/tasks/${_id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount > 0) {
          toast.success("✅ Task updated successfully!");

          navigate("/my-tasks");

          onUpdate && onUpdate();
          onClose && onClose();
        } else {
          toast.error("❌ Failed to update task!");
        }
      })
      .catch(() => {
        toast.error("❌ Error updating task!");
      });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div
        className="bg-white rounded-lg w-full max-w-2xl"
        style={{ maxHeight: "75vh", overflow: "hidden" }}>
        <div className="flex justify-between items-center px-4 py-2 border-b">
          <h2 className="text-lg font-semibold">Update Task</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-xl">
            ✕
          </button>
        </div>

        {/* Scrollable form container */}
        <div
          className="overflow-y-auto px-4 py-4"
          style={{ maxHeight: "calc(75vh - 60px)" }}>
          <form onSubmit={handleSubmit}>
            {/* User Name */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">User Name</label>
              <input
                type="text"
                value={userName || ""}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100"
              />
            </div>

            {/* User Email */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">User Email</label>
              <input
                type="email"
                value={userEmail || ""}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100"
              />
            </div>

            {/* Title */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Task Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>

            {/* Category */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Category *</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>

            {/* Description */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 rounded-md"></textarea>
            </div>

            {/* Deadline */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Deadline *</label>
              <input
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>

            {/* Budget */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Budget ($)</label>
              <input
                type="number"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                min="0"
                step="0.01"
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-100">
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                Update
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateTaskModal;
