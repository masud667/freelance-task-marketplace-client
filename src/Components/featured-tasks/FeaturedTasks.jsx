import { useEffect, useState } from "react";

const FeaturedTasks = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("https://freelance-task-site-server.vercel.app/tasks/featured")
      .then(res => res.json())
      .then(data => setTasks(data.slice(0, 6))) // Ensure max 6 tasks
      .catch(err => console.error(err));
  }, []);

  // Handle empty state
  if (tasks.length === 0) {
    return (
      <div className="py-16 text-center">
        <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-teal-100 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">No Featured Tasks Yet</h3>
        <p className="text-gray-500 max-w-md mx-auto">Check back soon for featured opportunities. New tasks added daily!</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Featured <span className="text-teal-500">Opportunities</span>
        </h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Discover top-rated tasks with competitive budgets and clear deadlines
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {tasks.map(task => (
          <div 
            key={task._id} 
            className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <span className="inline-block px-3 py-1 text-xs font-semibold text-teal-600 bg-teal-50 rounded-full">
                    {task.category}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-gray-900 line-clamp-1">{task.title}</h3>
                </div>
                <span className="bg-teal-100 text-teal-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                  FEATURED
                </span>
              </div>

              <p className="mt-4 text-gray-600 line-clamp-2 h-12">{task.description}</p>
              
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-teal-100 p-2 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-xs text-gray-500">Deadline</p>
                    <p className="text-sm font-medium text-gray-900">
                      {new Date(task.deadline).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-teal-100 p-2 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-xs text-gray-500">Budget</p>
                    <p className="text-sm font-medium text-gray-900">${task.budget}</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 pt-5 border-t border-gray-100 flex justify-between items-center">
                <div className="flex items-center">
                  <div className="bg-gray-200 border-2 border-dashed rounded-xl w-10 h-10" />
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">Client</p>
                    <p className="text-xs text-gray-500">Verified</p>
                  </div>
                </div>
                <button className="px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white text-sm font-medium rounded-lg transition duration-200">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <button className="px-6 py-3 border border-teal-500 text-teal-500 hover:bg-teal-50 rounded-lg font-medium transition duration-200">
          Browse All Opportunities
        </button>
      </div>
    </div>
  );
};

export default FeaturedTasks;