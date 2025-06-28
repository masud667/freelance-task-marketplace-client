import React, { useState, use } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthContext } from '../../Provider/AuthContext';

const AddTaskDetails = () => {
  const { user } = use(AuthContext);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Web Development',
    description: '',
    deadline: '',
    budget: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

//  const handleSubmit = async (e) => {
//   e.preventDefault();
//   setLoading(true);

//   try {
//     const form = e.target;
//     const rawFormData = new FormData(form);
//     const taskData = Object.fromEntries(rawFormData.entries());

//     // Add user info
//     const newTask = {
//       ...taskData,
//       userEmail: user.email,
//       userName: user.name,
//     };

//     const response = await fetch('/api/tasks', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         'Authorization': `Bearer ${localStorage.getItem('token')}`
//       },
//       body: JSON.stringify(newTask),
//     });

//     const data = await response.json();

//     if (!response.ok) throw new Error(data.message || 'Failed to add task');

//     toast.success('Task added successfully!');

//     // Reset form
//     setFormData({
//       title: '',
//       category: 'Web Development',
//       description: '',
//       deadline: '',
//       budget: '',
//     });

//     form.reset();
//   } catch (error) {
//     toast.error(error.message);
//   } finally {
//     setLoading(false);
//   }
// };

const handleSubmit = (e) => {
  e.preventDefault();
  setLoading(true);

  const form = e.target;
  const rawFormData = new FormData(form);
  const taskData = Object.fromEntries(rawFormData.entries());

  const newTask = {
    ...taskData,
    userEmail: user.email,
    userName: user.name,
  };

  fetch("http://localhost:3000/tasks", {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(newTask),
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.insertedId) {
        toast.success("✅ Task added successfully!");
        // Reset form state
        setFormData({
          title: '',
          category: 'Web Development',
          description: '',
          deadline: '',
          budget: '',
        });
        form.reset();
      } else {
        throw new Error("Failed to add task!");
      }
    })
    .catch((error) => {
      console.log(error);
      toast.error(error.message);
    })
    .finally(() => {
      setLoading(false);
    });
};

  const categories = [
    'Web Development',
    'Design',
    'Writing',
    'Marketing',
    'Research',
    'Content Creation',
    'SEO',
    'Data Analysis'
  ];

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md mt-10">
      <ToastContainer position="top-right" autoClose={3000} />
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Add New Task</h2>
      
      <form onSubmit={handleSubmit}>
        {/* Task Title */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="title">
            Task Title *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Category */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="category">
            Category *
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="description">
            Description *
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows="4"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        {/* Deadline */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="deadline">
            Deadline *
          </label>
          <input
            type="date"
            id="deadline"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Budget */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="budget">
            Budget ($)
          </label>
          <input
            type="number"
            id="budget"
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            min="0"
            step="0.01"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* User Email (Read-only) */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">
            Your Email
          </label>
          <input
            type="email"
            value={user?.email || ''}
            readOnly
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
          />
        </div>

        {/* User Name (Read-only) */}
        <div className="mb-6">
          <label className="block text-gray-700 mb-2">
            Your Name
          </label>
          <input
            type="text"
            value={user?.name || ''}
            readOnly
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {loading ? 'Adding Task...' : 'Add Task'}
        </button>
      </form>
    </div>
  );
};

export default AddTaskDetails;