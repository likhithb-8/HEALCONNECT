// lib/fetchPatients.js
import { useState, useEffect } from "react";

/**
 * Asynchronous function to fetch patient data.
 * Useful for scenarios where hooks cannot be used (e.g., inside other async functions).
 * @returns {Promise<{loading: boolean, error: string|null, patients: Array}>}
 */
export async function fetchPatientsData() {
  try {
    // Simulate network delay for realistic performance testing
    await new Promise((resolve) => setTimeout(resolve, 300));

    const mockPatients = [
      {
        id: "001",
        name: "Kumar Pandule",
        firstName: "Kumar",
        middleName: "",
        lastName: "Pandule",
        doctor: "Dr Vishal Deshpande",
        status: "Viral Fever",
        date: "15-01-2021",
        number: "1234567890",
        city: "Pune",
        aadhar: "1234-5678-9012",
      },
      {
        id: "002",
        name: "Nandita Sharma",
        firstName: "Nandita",
        middleName: "",
        lastName: "Sharma",
        doctor: "Dr Hema Pawar",
        status: "Kidney Heart-Attack",
        date: "15-01-2021",
        number: "0987654321",
        city: "Mumbai",
        aadhar: "9876-5432-1098",
      },
    ];

    return { loading: false, error: null, patients: mockPatients };
  } catch (err) {
    return { loading: false, error: err.message, patients: [] };
  }
}

/**
 * React hook for fetching and managing patient data state.
 * @returns {{loading: boolean, error: string|null, patients: Array}}
 */
function FetchPatients() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    let isMounted = true;

    async function load() {
      setLoading(true);
      const result = await fetchPatientsData();
      if (isMounted) {
        setPatients(result.patients);
        setError(result.error);
        setLoading(false);
      }
    }

    load();

    return () => {
      isMounted = false;
    };
  }, []);

  return { loading, error, patients };
}

export default FetchPatients;
