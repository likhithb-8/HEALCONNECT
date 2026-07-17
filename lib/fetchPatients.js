// lib/fetchPatients.js
import { useState, useEffect } from "react";

/**
 * Simulates a 300ms API delay using a Promise to represent network latency
 * while returning mock patient data for development and testing.
 * Includes detailed properties to maintain compatibility with PatientCard components.
 */
export async function fetchPatientsData() {
  const mockPatients = [
    {
      id: "001",
      firstName: "Kumar",
      middleName: "",
      lastName: "Pandule",
      name: "Kumar Pandule",
      doctor: "Dr Vishal Deshpande",
      status: "Viral Fever",
      date: "15-01-2021",
      number: "+91 98765 43210",
      city: "Pune",
      aadhar: "1234-5678-9012"
    },
    {
      id: "002",
      firstName: "Nandita",
      middleName: "",
      lastName: "Sharma",
      name: "Nandita Sharma",
      doctor: "Dr Hema Pawar",
      status: "Kidney Heart-Attack",
      date: "15-01-2021",
      number: "+91 87654 32109",
      city: "Mumbai",
      aadhar: "9876-5432-1098"
    },
  ];

  // Simulating 300ms network delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockPatients;
}

export default function FetchPatients() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    fetchPatientsData()
      .then((data) => {
        if (isMounted) {
          setPatients(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || "Failed to fetch patients.");
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return { loading, error, patients };
}
