import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, useLoaderData } from 'react-router';
import { AuthContext } from '../../Provider/AuthContext';

const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const taskdata = useLoaderData();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login', { state: { from: `/browse-tasks/${id}` } });
      return;
    }

    const foundTask = taskdata.find((t) => t.id.toString() === id);
    if (!foundTask) {
      setError('Task not found');
      setLoading(false);
      return;
    }
    
    setTask(foundTask);
    setLoading(false);
  }, [id, user, navigate, taskdata]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-red-50 border-l-4 border-red-500 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white shadow-md rounded-lg p-6 text-center">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="mt-2 text-lg font-medium text-gray-900">Task not found</h3>
          <p className="mt-1 text-gray-500">The requested task could not be located.</p>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    
    const options = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Status configuration
  const statusConfig = {
    completed: { class: 'bg-green-100 text-green-800', label: 'Completed' },
    'in-progress': { class: 'bg-yellow-100 text-yellow-800', label: 'In Progress' },
    pending: { class: 'bg-blue-100 text-blue-800', label: 'Pending' },
    default: { class: 'bg-gray-100 text-gray-800', label: 'Not Started' }
  };

  // Priority configuration
  const priorityConfig = {
    high: { class: 'text-red-600', label: 'High' },
    medium: { class: 'text-yellow-600', label: 'Medium' },
    low: { class: 'text-green-600', label: 'Low' },
    default: { class: 'text-gray-600', label: 'Normal' }
  };

  const status = task.status || 'pending';
  const priority = task.priority || 'default';
  
  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Task Details</h1>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusConfig[status]?.class || statusConfig.default.class}`}>
          {statusConfig[status]?.label || statusConfig.default.label}
        </span>
      </div>

      <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200">
        <div className="p-5 sm:p-6">
          {/* Task Header */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-1">{task.title}</h2>
            <div className="flex items-center text-gray-600">
              <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
              </svg>
              <span>Due: {formatDate(task.postedDate)}</span>
            </div>
          </div>

          {/* Task Metadata */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="space-y-3">
              <div className="flex">
                <span className="font-medium text-gray-700 w-32">Priority:</span>
                <span className={`font-semibold ${priorityConfig[priority]?.class || priorityConfig.default.class}`}>
                  {priorityConfig[priority]?.label || priorityConfig.default.label}
                </span>
              </div>
              
              <div className="flex">
                <span className="font-medium text-gray-700 w-32">Created:</span>
                <span>{formatDate(task.updatedAt)}</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex">
                <span className="font-medium text-gray-700 w-32">Category:</span>
                <span>{task.category || 'General'}</span>
              </div>
              
              <div className="flex">
                <span className="font-medium text-gray-700 w-32">Last Updated:</span>
                <span>{formatDate(task.deadline)}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-3">Description</h3>
            <div className="prose max-w-none text-gray-700 bg-gray-50 p-4 rounded-lg min-h-[100px]">
              {task.description || (
                <p className="text-gray-500 italic">No description provided for this task</p>
              )}
            </div>
          </div>

          {/* Budget */}
          {task.budget && (
            <div className="mt-6 flex items-center">
              <span className="font-medium text-gray-700 mr-3">Budget:</span>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full font-medium">
                ${parseFloat(task.budget).toFixed(2)}
              </span>
            </div>
          )}

          {/* Attachments */}
          {task.attachments && task.attachments.length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-3">Attachments</h3>
              <div className="flex flex-wrap gap-2">
                {task.attachments.map((file, index) => (
                  <a 
                    key={index}
                    href={file.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition text-sm"
                  >
                    <svg className="w-4 h-4 mr-2 text-gray-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                    </svg>
                    <span className="truncate max-w-[120px]">{file.name}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskDetails;