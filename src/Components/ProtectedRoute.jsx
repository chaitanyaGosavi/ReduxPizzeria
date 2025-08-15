import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({children}) => {
    const userName = useSelector((state) => state.user.userName);
    if (!userName) {
        return <Navigate to='/' />
    }
  return children
}

export default ProtectedRoute
