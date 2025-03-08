import { useState } from 'react';
import axios from 'axios';
import useAuthStore from "@/store/authStore";
import useShowToast from "./useShowToast";
import { API_BASE_URL } from "@/constants";

function useSignUpWithEmailAndPassword() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const showToast = useShowToast();
    const loginUser = useAuthStore((state) => state.login);

    const signup = async (inputs) => {
        if (!inputs.email || !inputs.password || !inputs.username || !inputs.fullName) {
            showToast("Error", "Please fill all the fields", "error");
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const response = await axios.post(API_BASE_URL + "/api/auth/signup", inputs);
            if (response.status === 201) {
                loginUser(response.data);
                showToast("Success", "Account created successfully", "success");
            }
        } catch (error) {
            setError(error.message);
            showToast("Error", error.message, "error");
        } finally {
            setLoading(false);
        }
    };

    return { loading, error, signup };
}

export default useSignUpWithEmailAndPassword;