import { Link, NavLink } from "react-router";


const Navbar = () => {


  const handleLogout = () => {
    logOut()
      .then(() => navigate("/"))
      .catch((error) => console.log(error));
  };

  const navLinks = (
    <>
      <li><NavLink to="/" className="font-semibold">Home</NavLink></li>
      <li><NavLink to="/tasks" className="font-semibold">Browse Tasks</NavLink></li>
    
          <li><NavLink to="/add-task" className="font-semibold">Add Task</NavLink></li>
          <li><NavLink to="/my-tasks" className="font-semibold">My Posted Tasks</NavLink></li>
      
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-md sticky top-0 z-50">
      <div className="navbar-start">
        <Link to="/" className="text-2xl font-bold text-primary">TaskNest</Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 space-x-2">hello</ul>
      </div>

      <div className="navbar-end space-x-3">
       
          
            <Link to="/login" className="btn btn-outline btn-primary btn-sm">Login</Link>
            <Link to="/register" className="btn btn-primary btn-sm">Signup</Link>
          
       
          <div className="flex items-center space-x-3">
            <div className="tooltip tooltip-bottom" >
              <img
                
                alt="User Avatar"
                className="w-10 h-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2"
              />
            </div>
            <button onClick={handleLogout} className="btn btn-error btn-sm text-white">
              Log out
            </button>
          </div>
      
        {/* Responsive Hamburger */}
        <div className="dropdown dropdown-end lg:hidden">
          <label tabIndex={0} className="btn btn-ghost">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
          >
           
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
