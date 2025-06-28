
import React, { useEffect } from 'react';


const FeaturedTasks = () => {
  
    return (
       <div>
      <h2 className="text-2xl font-bold text-center mb-4">Featured Tasks</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
          <div  className="p-4 border rounded shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold">title</h3>
            <p>Deadline: 12:23</p>
            <p className="text-sm text-gray-600">description</p>
          </div>
      
      </div>
    </div>
    );
};

export default FeaturedTasks;