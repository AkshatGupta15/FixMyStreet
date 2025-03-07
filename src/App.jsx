import { useState } from 'react';
import './App.css';
import HomePage from './pages/HomePage';
import PageLayout from './Layout/layout';
import { Navigate, Route, Routes } from 'react-router-dom';
import TemplateReact from './pages/Template1';
import { SimpleRegistrationForm } from './pages/RegisterPage';
import { LoginPage } from './pages/SignUpPage';
import PrivateRoute from './components/PrivateRoute';
import PublicRoute from './components/PublicRoute';

function App() {
  localStorage.setItem('chakra-ui-color-mode', 'light');
  return (
    <PageLayout>
      <Routes>
        {/* Define the homepage route separately */}
        <Route path="/" element={<PrivateRoute><HomePage /></PrivateRoute>} />
        <Route path="/register" element={<PublicRoute><SimpleRegistrationForm /></PublicRoute>} />
        <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
        {/* <Route path="/" element={<TemplateReact />} /> */}

        {/* Define a parent route with PageLayout */}
        {/* <Route element={<PageLayout />}> */}
        <Route path="/we" element={<PrivateRoute><HomePage /></PrivateRoute>} />
        <Route path="/all" element={<PrivateRoute><TemplateReact /></PrivateRoute>} />
        {/* Add other routes here */}
        {/* </Route> */}
      </Routes>
    </PageLayout>
  );
}

export default App;