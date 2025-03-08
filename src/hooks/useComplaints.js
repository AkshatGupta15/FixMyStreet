import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '@/constants';


const useComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const getComplaints = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('No token found');
        setLoading(false);
        navigate('/login');
        return;
      }

      try {
        const response = await axios.get(`${API_BASE_URL}/api/complaints/all`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = response.data;
        // const complaints = data.slice(0, 4);
        const complaints = data;
        // console.log(complaints);
        setComplaints(complaints);
        setLoading(false);
      } catch (error) {
        console.error(error);
        if (error.response && (error.response.data.error === 'invalid token')) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          navigate('/login');
        } else {
          setError(error);
        }
        setLoading(false);
      }
    };
    getComplaints();
  }, [navigate]);

  return { complaints, loading, error };
};

export default useComplaints;