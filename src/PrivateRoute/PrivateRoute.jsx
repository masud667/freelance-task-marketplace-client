import React, { use } from 'react';
import { AuthContext } from '../Provider/AuthContext';
import { Navigate } from 'react-router';
import Loading from '../Components/Loading';

const PrivateRoute = ({children}) => {
    const {user, loading}= use(AuthContext)
    // console.log(user)
    //if-> user thake .  return children

    if(loading){
        return <Loading></Loading>
    }
    if(user && user.email){
        return children
    }
    return <Navigate to='/login'></Navigate>
    
    //if-> user na thake Navigate -> login 
};

export default PrivateRoute;