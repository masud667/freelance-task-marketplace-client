import React, { useState } from "react";
import {
  FaSearch,
  FaCalendarAlt,
  FaDollarSign,
  FaTags,
  FaUser,
  FaFilter,
} from "react-icons/fa";
import Header from "../../Components/Header/Header";
import { Link, useLoaderData } from "react-router";
import { div } from "framer-motion/client";

const BrowseTasks = () => {
  // Filter states
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [budgetFilter, setBudgetFilter] = useState("any");
  const [searchQuery, setSearchQuery] = useState("");

  // Mock task data
  const tasks = useLoaderData();
  // console.log(tasks);
  // Filter tasks based on selected filters
  const filteredTasks = tasks.filter((task) => {
    const matchesCategory =
      categoryFilter === "all" || task.category === categoryFilter;
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase());

    let matchesBudget = true;
    if (budgetFilter === "low") matchesBudget = task.budget < 1000;
    if (budgetFilter === "medium")
      matchesBudget = task.budget >= 1000 && task.budget <= 2500;
    if (budgetFilter === "high") matchesBudget = task.budget > 2500;

    return matchesCategory && matchesSearch && matchesBudget;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <Header></Header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            Browse <span className="text-teal-600">Available Tasks</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find freelance opportunities that match your skills. Filter by
            category, budget, or search for specific tasks.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search tasks by title or keywords..."
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center">
                <FaFilter className="text-teal-600 mr-2" />
                <select
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}>
                  <option value="all">All Categories</option>
                  <option value="Design">Design</option>
                  <option value="Development">Development</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Analytics">Analytics</option>
                  <option value="Writing">Writing</option>
                </select>
              </div>

              <div className="flex items-center">
                <FaDollarSign className="text-teal-600 mr-2" />
                <select
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={budgetFilter}
                  onChange={(e) => setBudgetFilter(e.target.value)}>
                  <option value="any">Any Budget</option>
                  <option value="low">Under $1000</option>
                  <option value="medium">$1000 - $2500</option>
                  <option value="high">Over $2500</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Tasks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
            
              <div
                key={task.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        task.category === "Design"
                          ? "bg-blue-100 text-blue-800"
                          : task.category === "Development"
                          ? "bg-green-100 text-green-800"
                          : task.category === "Marketing"
                          ? "bg-purple-100 text-purple-800"
                          : "bg-amber-100 text-amber-800"
                      }`}>
                      {task.category}
                    </span>
                    <div className="text-2xl font-bold text-green-600">
                      ${task.budget} 
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {task.title}
                  </h3>
                  <p className="text-gray-600 mb-5 line-clamp-3">
                    {task.description}
                  </p>

                  <div className="flex items-center text-gray-500 mb-4">
                    <FaCalendarAlt className="mr-2" />
                    <span>Deadline: {task.deadline}</span>
                  </div>

                  <div className="mb-5">
                    <h4 className="font-medium text-gray-700 mb-2">
                      Required Skills:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {task.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between items-center border-t border-gray-100 pt-4">
                    <div className="flex items-center">
                      <div className="bg-gray-200 border-2 border-dashed rounded-xl w-8 h-8 mr-2" />
                      <div>
                        <p className="text-sm font-medium text-gray-700">
                          {task.postedBy}
                        </p>
                        <p className="text-xs text-gray-500">
                          {task.postedDate}
                        </p>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">
                      <span className="font-medium">{task.proposals}</span>{" "}
                      proposals
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 px-6 py-4">
                  <Link
                    to={`/browse-tasks/${task.id}`}
                   
                    className="w-full bg-teal-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-lg transition duration-300 flex items-center justify-center">
                    See Details 
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 ml-2"
                      viewBox="0 0 20 20"
                      fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-700 mb-2">
                No tasks found
              </h3>
              <p className="text-gray-600 max-w-md mx-auto">
                Try adjusting your filters or search query to find available
                tasks.
              </p>
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-12">
          <nav className="flex items-center space-x-2">
            <button className="px-4 py-2 text-gray-500 rounded-lg hover:bg-gray-100">
              Previous
            </button>
            <button className="px-4 py-2 bg-teal-600 text-white rounded-lg font-medium">
              1
            </button>
            <button className="px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100">
              2
            </button>
            <button className="px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100">
              3
            </button>
            <span className="px-2 text-gray-500">...</span>
            <button className="px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100">
              8
            </button>
            <button className="px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100">
              Next
            </button>
          </nav>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-16 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">TaskMarket</h3>
              <p className="text-gray-400">
                Connecting talented freelancers with businesses worldwide since
                2020.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">For Freelancers</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Browse Tasks
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Success Stories
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">For Clients</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Post a Task
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Find Freelancers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Pricing
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Contact Support
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>© 2023 TaskMarket. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BrowseTasks;
