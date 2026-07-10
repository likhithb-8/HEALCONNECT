// lib/fetchPatients.js
import { useState, useEffect } from "react";

export async function fetchPatientsData() {
  const mockPatients = [
    { id: "001", name: "Kumar Pandule", doctor: "Dr Vishal Deshpande", status: "Viral Fever", date: "15-01-2021" },
    { id: "002", name: "Nandita Sharma", doctor: "Dr Hema Pawar", status: "Kidney Heart-Attack", date: "15-01-2021" },
  ];

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));

  return {
    loading: false,
    error: null,
    patients: mockPatients
  };
}

function FetchPatients() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      setLoading(true);
      try {
        const result = await fetchPatientsData();
        if (isMounted) {
          setPatients(result.patients);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  return { loading, error, patients };
}

export default FetchPatients;
