import { useState } from "react";
import axios from "axios";
import useShowToast from "@/hooks/useShowToast";
import { API_BASE_URL } from "@/constants";

const useCreateComplaint = () => {
  const showToast = useShowToast();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createComplaint = async (formData) => {
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(`${API_BASE_URL}/api/complaints/create`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });
      if (response.status === 201) {
        showToast("Success", "Complaint created successfully", "success");
      } else {
        showToast("Error", "Failed to create complaint", "error");
      }
    } catch (error) {
      setError(error.message);
      showToast("Error", error.response?.data?.message || error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, createComplaint };
};

export default useCreateComplaint;