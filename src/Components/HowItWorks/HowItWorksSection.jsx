
import React from 'react';
import { FaSearch, FaStar, FaUserPlus, FaComments, FaFileSignature, FaTasks, FaEye, FaThumbsUp } from 'react-icons/fa';
import { Link } from 'react-router';

const HowItWorksSection = () => {
 const steps = [
  {
    icon: <FaSearch className="w-6 h-6" />,
    title: "Explore Projects",
    description: "Look through various freelancer profiles and project ideas.",
    color: "bg-teal-100 text-teal-600",
  },
  {
    icon: <FaUserPlus className="w-6 h-6" />,
    title: "Post a Task",
    description: "Create a clear and detailed task listing.",
    color: "bg-teal-100 text-teal-600",
  },
  {
    icon: <FaComments className="w-6 h-6" />,
    title: "Discuss Requirements",
    description: "Communicate with freelancers to finalize project details.",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: <FaFileSignature className="w-6 h-6" />,
    title: "Set Agreement",
    description: "Define deliverables, budget, and milestones.",
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    icon: <FaTasks className="w-6 h-6" />,
    title: "Start Work",
    description: "Freelancer begins working as per agreed plan.",
    color: "bg-pink-100 text-pink-600",
  },
  {
    icon: <FaEye className="w-6 h-6" />,
    title: "Monitor Progress",
    description: "Check updates and provide feedback during development.",
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    icon: <FaThumbsUp className="w-6 h-6" />,
    title: "Approve Delivery",
    description: "Review final work and approve if satisfied.",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: <FaStar className="w-6 h-6" />,
    title: "Leave Review",
    description: "Rate the freelancer and share your experience.",
    color: "bg-orange-100 text-orange-600",
  },
];


  return (
    <section className="py-16 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">How <span className='text-teal-600'>TaskFlow Works</span></h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Simple steps to get your projects done with the best talent
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-8">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="w-full md:w-64 bg-white rounded-xl shadow-lg p-6 border border-gray-100 transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-6 ${step.color}`}>
                {step.icon}
              </div>
              <div className="text-lg font-bold text-gray-800 mb-2 flex items-center">
                <span className="mr-2 bg-gray-800 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
                  {index + 1}
                </span>
                {step.title}
              </div>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-gradient-to-r from-teal-500 to-purple-600 rounded-2xl p-8 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0 md:mr-6">
              <h3 className="text-2xl font-bold mb-2">Ready to get started?</h3>
              <p className="opacity-90">Join thousands of clients and freelancers finding success on TaskFlow</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to='/add-task' className="btn btn-lg bg-white text-teal-600 hover:bg-gray-100 rounded-full px-8">
                Post a Project
              </Link>
              <Link to='/browse-tasks' className="btn btn-lg bg-transparent border-2 border-white text-white hover:bg-white/10 rounded-full px-8">
                Browse Talent
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;