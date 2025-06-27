import React from 'react';
import { createContext } from "react";

export const AuthContext= createContext(null)
const AuthProvider = ({children}) => {

    const userInfo = {
     
    }
    return (
       <AuthContext value={userInfo}>
        {children}
       </AuthContext>
    );
};

export default AuthProvider;