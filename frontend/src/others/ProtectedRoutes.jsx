import React, { useContext } from 'react'
import { AuthContext } from '../Context/AuthContext'
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoutes = () => {
    const { user, loading } = useContext(AuthContext);

    if (loading === true) {
        return <p className='text-2xl color-black font-bold'>Loading...</p>;
    }
    return (user ? < Outlet /> : <Navigate to='/login' />)

}

export default ProtectedRoutes
