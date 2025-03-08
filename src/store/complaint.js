import create from 'zustand';
import axios from 'axios';
import { API_BASE_URL } from '@/constants';

const useComplaintStore = create((set) => ({
  complaints: [],
  loading: false,
  error: null,

  fetchComplaints: async () => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get(`${API_BASE_URL}/api/complaints`);
      set({ complaints: response.data, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  addComplaint: (complaint) => set((state) => ({
    complaints: [complaint, ...state.complaints],
  })),

  deleteComplaint: async (complaintID) => {
    set({ loading: true, error: null });
    try {
      await axios.delete(`${API_BASE_URL}/api/complaints/${complaintID}`);
      set((state) => ({
        complaints: state.complaints.filter((complaint) => complaint.id !== complaintID),
        loading: false,
      }));
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },
}));

export default useComplaintStore;