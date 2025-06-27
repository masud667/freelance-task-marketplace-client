import React from 'react';
import Navber from '../Navber/Navber';

const Header = () => {
    return (
        <div className=' bg-base-100 shadow-md '>
          <header className="w-11/12 mx-auto ">
              <Navber></Navber>
          </header>
        </div>
    );
};

export default Header;