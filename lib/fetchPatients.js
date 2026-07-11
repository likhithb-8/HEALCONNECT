// lib/fetchPatients.js
import { useState, useEffect } from "react";

/**
 * Asynchronous function to fetch patient data.
 * Useful for calling inside other async functions or useEffect without breaking Rules of Hooks.
 */
export const fetchPatientsData = async () => {
  return new Promise((resolve) => {
    // Simulate API delay
    setTimeout(() => {
      const mockPatients = [
        { id: "001", name: "Kumar Pandule", doctor: "Dr Vishal Deshpande", status: "Viral Fever", date: "15-01-2021" },
        { id: "002", name: "Nandita Sharma", doctor: "Dr Hema Pawar", status: "Kidney Heart-Attack", date: "15-01-2021" },
      ];
      resolve({ loading: false, error: null, patients: mockPatients });
    }, 300);
  });
};

/**
 * Hook to fetch patients.
 * Standard UI hook for components that just need the data on mount.
 */
function FetchPatients() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const result = await fetchPatientsData();
        setPatients(result.patients);
        setLoading(false);
      } catch (err) {
        setError(err.message || "Failed to fetch patients");
        setLoading(false);
      }
    };
    load();
  }, []);

  return { loading, error, patients };
}

export default FetchPatients;
