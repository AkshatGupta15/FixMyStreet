import { useState } from 'react';
import './App.css';
import HomePage from './pages/HomePage';
import PageLayout from './Layout/layout';
import { Navigate, Route, Routes } from 'react-router-dom';
import { SimpleRegistrationForm } from './pages/RegisterPage';
import { LoginPage } from './pages/SignUpPage';
import PrivateRoute from './components/PrivateRoute';
import PublicRoute from './components/PublicRoute';
import { CreateComplaintStepper } from './pages/CreateComplaintPage';
import TemplateDemo from './components/custom/fileUpload';
import FileUpload from './components/custom/fileUpload';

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
        <Route path="/create" element={<PrivateRoute><CreateComplaintStepper /></PrivateRoute>} />
        <Route path="/test" element={<FileUpload/>} />
        {/* Add other routes here */}
        {/* </Route> */}
      </Routes>
    </PageLayout>
  );
}

export default App;