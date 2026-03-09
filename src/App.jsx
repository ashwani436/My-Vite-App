// import { useState, React } from "react";
// import PreventRerendring from "./components/PreventRendering/PreventRerendring";
// import ContextParent, { UserProvider } from "./components/ContextApi/UserProvider";
// import ComponentHasError from "./components/ErrorBoundry/ComponentHasError";
// import ErrorBoundary from "./components/ErrorBoundry/ErrorBoundry";
// import TempParent from "./components/UseMemoExample/TempConvertor";
// import Form from "./components/Form";
// import withLoading from "./components/Higherorder/withAuth";
// import DisplayData from "./components/Higherorder/Dashboard";
import { useEffect, Suspense, lazy } from 'react';
import { Route, Routes, Navigate, useNavigate, useLocation } from 'react-router-dom';
// import withAuth from "./components/Higherorder/withAuth";
import Dashboard from "./components/Higherorder/Dashboard";
import withAuth from "./components/Higherorder/withAuth";
import Login from './components/Login/Login.jsx'; // new login component
import Header from './components/Header';
import Home from './components/Home';
import UserProfile from './components/ContextApi/UserProfile';

const Products = lazy(() => import('./components/Virtualization/Products.tsx'));  // Dynamic import for code splitting and lazy loading
// import Todo from "./components/TodoApp/Todo";
// import axiosClient from "./components/Interceptors/interceptor";

const ProtectedDashboard = withAuth(Dashboard);
const ProtectedHome = withAuth(Home);

const ProtectedSettings = withAuth(() => <div>Settings Page - Only for Authenticated Users</div>);
const ProtectedProfile = withAuth(() => <UserProfile />);

const ProtectedProducts = withAuth(() => <Products />);


// ****************************************INTERCEPTOR *******************************************************************//

// const product = await axiosClient.get('/products/123');

// We use the withAuth HOC to protect routes or components by checking if a user is authenticated before rendering them.
// Reusable Login Logic Instead of writing auth checks in every component, we use withAuth() once and wrap any component we want to protect.


function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');

  // if user is already logged in and hits login or root, redirect them to home
  useEffect(() => {
    if (token && (location.pathname === '/' || location.pathname === '/login')) {
      navigate('/home', { replace: true });
    }
  }, [token, location, navigate]);

  return (
      <div>
        {/* header only shown to authenticated users */}
        <Header />
        {/*************************** How to Prevent Re-Rendering using memo=>React.memo() is a Higher Order Component (HOC) that helps optimize
                                      performance by preventing unnecessary re-renders of functional components.
                                      It remembers the previous props and will only re-render the component if the props have actually changed.  ***************************/}

        {/* <PreventRerendring/> */}

        {/*********************************** Context API ************/}
        {/* Step 4: Wrap your app with the UserProvider */}

        {/* ******************************** ERROR BOUNDRY*******************************************/}
        {/* <ErrorBoundary>
          <ComponentHasError />
          </ErrorBoundary> */}

        {/* HOC */}

        {/* A Higher Order Component is a function that takes a component and returns an enhanced component. 
            In my example, I created a withAuth HOC that checks if a user is authenticated using a token stored in localStorage.
            If the token exists, it renders the wrapped component, otherwise it redirects the user to the login page using
            React Router's Navigate component. This allows me to protect multiple routes like Dashboard, Home, and Profile 
            using the same reusable logic. */}

        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            {/* public routes */}
            <Route path="/" element={token ? <Navigate to="/home" replace /> : <Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<Navigate to={token ? "/home" : "/login"} replace />} />

            {/* protected routes */}
            <Route path="/home" element={<ProtectedHome />} />
            <Route path="/dashboard" element={<ProtectedDashboard />} />
            <Route path ="/products" element={<ProtectedProducts />} />
            <Route path="/settings" element={<ProtectedSettings />} />
            <Route path="/profile" element={<ProtectedProfile />} />
          </Routes>
        </Suspense>

        {/* <Form /> */}
      </div>
  );
}



export default App;