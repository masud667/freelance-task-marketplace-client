
import React, { useState } from 'react';
import { FaCode, FaPencilAlt, FaChartBar, FaMobileAlt, FaSearchDollar, FaPalette, FaGlobe, FaVideo, FaMusic, FaDatabase } from 'react-icons/fa';
import { Link } from 'react-router';

const TaskCategories = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  
  const categories = [
    { id: 'development', name: 'Development', icon: <FaCode />, count: 2450 },
    { id: 'design', name: 'Design', icon: <FaPalette />, count: 1860 },
    { id: 'marketing', name: 'Marketing', icon: <FaChartBar />, count: 1420 },
    { id: 'writing', name: 'Writing', icon: <FaPencilAlt />, count: 2100 },
    { id: 'mobile', name: 'Mobile', icon: <FaMobileAlt />, count: 920 },
    { id: 'business', name: 'Business', icon: <FaSearchDollar />, count: 1750 },
    { id: 'translation', name: 'Translation', icon: <FaGlobe />, count: 680 },
    { id: 'video', name: 'Video & Photo', icon: <FaVideo />, count: 1150 },
    { id: 'audio', name: 'Audio & Music', icon: <FaMusic />, count: 430 },
    { id: 'data', name: 'Data Science', icon: <FaDatabase />, count: 890 }
  ];

 const popularTasks = [
  {
    title: "Website Development",
    category: "development",
    price: "$500-$2000",
    delivery: "7-14 days",
    description: "Create responsive websites with modern frameworks like React, Vue, or Angular."
  },
  {
    title: "Logo Design",
    category: "design",
    price: "$100-$500",
    delivery: "3-7 days",
    description: "Professional logo design with multiple concepts and revisions."
  },
  {
    title: "Social Media Marketing",
    category: "marketing",
    price: "$300-$1000",
    delivery: "1 month",
    description: "Increase engagement and followers across all social platforms."
  },
  {
    title: "Blog Article Writing",
    category: "writing",
    price: "$50-$200",
    delivery: "3-5 days",
    description: "SEO-optimized articles on any topic with research and editing."
  },
  {
    title: "Mobile App UI/UX",
    category: "mobile",
    price: "$400-$1500",
    delivery: "10-20 days",
    description: "User-centered mobile app designs with prototypes and testing."
  },
  {
    title: "E-commerce Store Setup",
    category: "development",
    price: "$600-$2500",
    delivery: "10-15 days",
    description: "Full setup of online stores with Shopify or WooCommerce, including payment integration."
  }
];


  const filteredTasks = activeCategory === 'all' 
    ? popularTasks 
    : popularTasks.filter(task => task.category === activeCategory);

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Browse <span className='text-teal-600'>Task Categories</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Find the perfect service for your project among thousands of skilled freelancers
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button 
            className={`btn rounded-full px-6 py-2 transition-all ${
              activeCategory === 'all' 
                ? 'btn-primary bg-gradient-to-r from-teal-500 to-purple-600 text-white' 
                : 'btn-outline border-gray-300 text-gray-700 hover:border-teal-500'
            }`}
            onClick={() => setActiveCategory('all')}
          >
            All Categories
          </button>
          
          {categories.map((category) => (
            <button
              key={category.id}
              className={`btn rounded-full px-5 py-2 flex items-center transition-all ${
                activeCategory === category.id
                  ? 'btn-primary bg-gradient-to-r from-teal-500 to-purple-600 text-white'
                  : 'btn-outline border-gray-300 text-gray-700 hover:border-teal-500'
              }`}
              onClick={() => setActiveCategory(category.id)}
            >
              <span className="mr-2 text-lg">{category.icon}</span>
              {category.name}
              <span className="ml-2 bg-white/20 px-2 py-0.5 rounded-full text-sm">
                {category.count}
              </span>
            </button>
          ))}
        </div>

        {/* Popular Tasks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredTasks.map((task, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 transition-all duration-300 hover:shadow-xl"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{task.title}</h3>
                    <div className="badge badge-primary badge-outline mt-2">
                      {categories.find(cat => cat.id === task.category)?.name}
                    </div>
                  </div>
                  <div className="avatar placeholder">
                    <div className="bg-teal-100 text-teal-600 rounded-full w-12">
                      {categories.find(cat => cat.id === task.category)?.icon}
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6">{task.description}</p>
                
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-lg font-bold text-teal-600">{task.price}</span>
                    <div className="text-sm text-gray-500">Starting price</div>
                  </div>
                  <div className="text-right">
                    <span className="font-medium">{task.delivery}</span>
                    <div className="text-sm text-gray-500">Avg. delivery</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex justify-between items-center">
                <div className="flex items-center">
                  <div className="avatar-group -space-x-4">
                    {[1, 2, 3].map((item) => (
                      <div className="avatar" key={item}>
                        <div className="w-8">
                          <img 
                            src={`https://randomuser.me/api/portraits/${item % 2 === 0 ? 'women' : 'men'}/${item * 7}.jpg`} 
                            alt="Freelancer" 
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <span className="ml-4 text-gray-600">20+ freelancers</span>
                </div>
                <button className="btn btn-sm btn-primary bg-gradient-to-r from-teal-500 to-purple-600 border-0">
                  Browse Tasks
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Banner */}
        <div className="bg-gradient-to-r from-teal-600 to-purple-700 rounded-2xl p-8 text-white mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">85K+</div>
              <div className="opacity-80">Active Freelancers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">1.2M+</div>
              <div className="opacity-80">Tasks Completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="opacity-80">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="opacity-80">Support Available</div>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">
            Ready to find the perfect freelancer?
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Join thousands of businesses that have found success with our marketplace. 
            Post your task today and get proposals from skilled professionals within minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to='/add-task' className="btn btn-primary btn-lg bg-gradient-to-r from-teal-500 to-purple-600 border-0 text-white px-8 rounded-full">
              Post a Task
            </Link>
            <Link to='/browse-tasks' className="btn btn-outline btn-lg border-teal-500 text-teal-500 hover:bg-teal-50 px-8 rounded-full">
              Browse Freelancers
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TaskCategories;