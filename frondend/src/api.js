import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const predictSentence = async (sentence) => {
  try {
    const response = await axios.post(`${API_URL}/review/predict`, {
      sentence,
    });
    return response.data.prediction;
  } catch (error) {
    console.error("Error saat prediksi:", error);
    return null;
  }
};
