import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { Spinner } from '../Spinner/Spinner';

const ProtectedRoute = ({children, rolesPermitidos = []}) => {
    const {user, loading} = useAuth();

    console.log('Usuario:', user);
    console.log('Rol:', user?.rol);
    console.log('Cargando:', loading);
    console.log('Roles permitidos:', rolesPermitidos);

    if (loading) {
        return <Spinner/>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (!rolesPermitidos.includes(user.rol)) {
        return <Navigate to="/" replace />;
    }

    return <>{children}</>;
};

export default ProtectedRoute;