import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '@/constants';
import useShowToast from './useShowToast';

const useDeleteComplaint = () => {
  const showToast = useShowToast();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const deleteComplaint = async (complaintID) => {
    setLoading(true);
    const token = localStorage.getItem('token');
    if (!token) {
      setError('No token found');
      setLoading(false);
      navigate('/login');
      return;
    }

    try {
      const response = await axios.delete(`${API_BASE_URL}/api/complaints/${complaintID}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = response.data;
      console.log(data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      if (error.response && error.response.data.error === 'invalid token') {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
      } else {
        console.log(error);
        setError(error);
        showToast("Error", error.response?.data?.message || error.message, "error");
      }
      setLoading(false);
    }
  };

  return { deleteComplaint, loading, error };
};

export default useDeleteComplaint;