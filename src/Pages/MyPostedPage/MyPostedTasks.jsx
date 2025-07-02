import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../../Provider/AuthContext";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";
import Loading from "../../Components/Loading";

const MyPostedTasks = ({ myTasks }) => {
  const { user, loading } = useContext(AuthContext);
const [tasks, setTasks] = useState(myTasks || []);
const [loadingTasks, setLoadingTasks] = useState(true);
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [bidCounts, setBidCounts] = useState({});
  const [userBidCount, setUserBidCount] = useState(0);

  useEffect(() => {
  if (loading) return; // Wait for auth loading to finish

  if (!user) {
    navigate("/login", { state: { from: "/my-tasks" } });
    return;
  }

  if (myTasks) {
    setTasks(myTasks);
  }
  setLoadingTasks(false);
}, [user, loading, navigate, myTasks]);

if (loading || loadingTasks) {
  return <Loading />;
}

  const handleDelete = async (taskId) => {
  try {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    });

    if (result.isConfirmed) {
      await fetch(`http://localhost:3000/tasks/${taskId}`, {
        method: "DELETE",
      });

      setTasks(tasks.filter((task) => task._id !== taskId));
      setDeleteConfirm(null);

      Swal.fire("Deleted!", "Your task has been deleted.", "success");
    }
  } catch (err) {
    console.error(err);
    setError("Failed to delete task");
    Swal.fire("Error!", "Failed to delete task.", "error");
  }
};

  const handleViewBids = (taskId) => {
    setBidCounts((prev) => ({
      ...prev,
      [taskId]: (prev[taskId] || 0) + 1,
    }));
    setUserBidCount((prev) => prev + 1);
    navigate(`/task-bids/${taskId}`);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const statusBadge = (status) => {
    const statusConfig = {
      completed: { class: "bg-green-100 text-green-800", label: "Completed" },
      "in-progress": {
        class: "bg-yellow-100 text-yellow-800",
        label: "In Progress",
      },
      pending: { class: "bg-teal-100 text-teal-800", label: "Pending" },
    };
    const config = statusConfig[status] || statusConfig.pending;

    return (
      <span
        className={`px-2 py-1 rounded-full text-xs font-medium ${config.class}`}
      >
        {config.label}
      </span>
    );
  };

  if (loading) {
    return (
      <Loading></Loading>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-red-50 border-l-4 border-red-500 p-4">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      {/* Bid count header */}
      <div className="bg-teal-50 border-l-4 border-teal-500 p-4 mb-6 rounded">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <svg
              className="h-5 w-5 text-teal-400"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm text-teal-700">
              You've placed bids on{" "}
              <span className="font-semibold">{userBidCount}</span> opportunities
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          My Posted Tasks
        </h1>
        <button
          onClick={() => navigate("/add-task")}
          className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition"
        >
          + Create New Task
        </button>
      </div>

      {tasks.length === 0 ? (
        <div className="bg-white shadow rounded-lg p-8 text-center">
          <h3 className="mt-4 text-lg font-medium text-gray-900">
            No tasks posted yet
          </h3>
          <p className="mt-1 text-gray-500">Get started by creating a new task.</p>
          <button
            onClick={() => navigate("/add-task")}
            className="mt-6 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition"
          >
            Create Your First Task
          </button>
        </div>
      ) : (
        <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Task Title
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Deadline
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Budget
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Bids
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {tasks.map((task) => (
                  
                  <tr key={task._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {task.title}
                      </div>
                      <div className="text-sm text-gray-500">
                        Posted: {formatDate(task.creationTime)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {statusBadge(task.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(task.deadline)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      ${Number(task.budget || 0).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-100 text-teal-800">
                        {bidCounts[task._id] || task.bids} bids
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() => handleViewBids(task._id)}
                          className="text-teal-600 hover:text-teal-900 flex items-center"
                          title="View Bids"
                        >
                          <FaEye className="h-4 w-4 mr-1" />
                          <span className="sr-only md:not-sr-only">Bids</span>
                        </button>
                        <button
                          onClick={() => navigate(`/my-tasks/update-task/${task._id}`)}
                          className="text-yellow-600 hover:text-yellow-900 flex items-center"
                          title="Edit Task"
                        >
                          <FaEdit className="h-4 w-4 mr-1" />
                          <span className="sr-only md:not-sr-only">Update</span>
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(task._id)}
                          className="text-red-600 hover:text-red-900 flex items-center"
                          title="Delete Task"
                        >
                          <FaTrash className="h-4 w-4 mr-1" />
                          <span className="sr-only md:not-sr-only">Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Confirm Deletion
            </h3>
            <p className="text-gray-500 mb-6">
              Are you sure you want to delete this task? This action cannot be
              undone.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md"
              >
                Delete Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyPostedTasks;
