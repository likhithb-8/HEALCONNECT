import { useState, useEffect } from "react";

/**
 * Async function to fetch patient data.
 * Useful for calling inside useEffect or other async contexts.
 */
export async function fetchPatientsData() {
  // Simulating an API call
  return new Promise((resolve, reject) => {
    try {
      const mockPatients = [
        { id: "001", name: "Kumar Pandule", doctor: "Dr Vishal Deshpande", status: "Viral Fever", date: "15-01-2021" },
        { id: "002", name: "Nandita Sharma", doctor: "Dr Hema Pawar", status: "Kidney Heart-Attack", date: "15-01-2021" },
      ];
      setTimeout(() => {
        resolve(mockPatients);
      }, 300);
    } catch (err) {
      reject(err);
    }
  });
}

/**
 * Hook to manage patient data fetching state.
 */
function FetchPatients() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    let isMounted = true;
    const loadData = async () => {
      setLoading(true);
      try {
        const data = await fetchPatientsData();
        if (isMounted) {
          setPatients(data);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to fetch patients");
          setLoading(false);
        }
      }
    };

    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  return { loading, error, patients };
}

export default FetchPatients;
