import { useState, useEffect, useMemo, useRef } from "react";
import { onSnapshot, doc } from "firebase/firestore";
import { db } from "@lib/firebase";
import dynamic from "next/dynamic";
import Image from "next/image";
const ApexCharts = dynamic(() => import("react-apexcharts"), { ssr: false });

// Performance Optimization: Hoist static configuration outside the component to prevent re-allocation on every render.
const CHART_OPTIONS = {
  chart: {
    id: "realtime",
    height: 450,
    type: "line",
    animations: {
      enabled: true,
      easing: "linear",
      dynamicAnimation: {
        speed: 1000,
      },
    },
    toolbar: {
      show: false,
    },
    zoom: {
      enabled: false,
    },
  },
  dataLabels: { enabled: false },
  xaxis: {
    type: "datetime",
    range: 60 * 60,
    labels: { show: true },
    categories: [""],
  },
  yaxis: { max: 1000, min: -1600, tickAmount: 25 },
  legend: { show: false },
  stroke: { curve: "smooth" },
  markers: { size: 0 },
};

// Performance Optimization: Pre-defined ECG waveform pattern to reduce object creation in the high-frequency interval.
const ECG_WAVEFORM_PATTERN = [
  { offset: 0, y: 64 }, { offset: 5, y: 168 }, { offset: 10, y: 220 }, { offset: 15, y: 350 },
  { offset: 20, y: 550 }, { offset: 25, y: 880 }, { offset: 30, y: 520 }, { offset: 35, y: 320 },
  { offset: 40, y: 150 }, { offset: 45, y: 80 }, { offset: 50, y: 50 }, { offset: 55, y: 20 },
  { offset: 60, y: 10 }, { offset: 65, y: 15 }, { offset: 70, y: 10 }, { offset: 75, y: -10 },
  { offset: 80, y: -50 }, { offset: 85, y: -150 }, { offset: 90, y: -350 }, { offset: 95, y: -750 },
  { offset: 100, y: -1150 }, { offset: 105, y: -1520 }, { offset: 110, y: -1150 }, { offset: 115, y: -650 },
  { offset: 120, y: -350 }, { offset: 125, y: -150 }, { offset: 130, y: -80 }, { offset: 135, y: -50 },
  { offset: 140, y: -20 }, { offset: 145, y: -30 }, { offset: 150, y: -20 }, { offset: 155, y: -40 },
  { offset: 160, y: -30 }, { offset: 165, y: -40 },
];

export default function ECGMonitor() {
  // Performance Optimization: Initialize data as {} and consolidate deviceStatus into data state
  // to ensure consistent property access and reduce render cycles during Firestore updates.
  const [data, setData] = useState({});
  const [ecgData, setECGData] = useState([{ x: Date.now(), y: 0 }]);

  // Use ref to track pulse without triggering interval resets
  const pulseRef = useRef(0);

  useEffect(() => {
    const docRef = doc(db, "devices", "0001");

    // Get real-time updates (onSnapshot handles initial data too)
    const unsubscribe = onSnapshot(docRef, (doc) => {
      if (doc.exists()) {
        const docData = doc.data();
        setData({ ...docData });
        pulseRef.current = docData.pulse;
      } else {
        console.log("No such document!");
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const pulse = pulseRef.current;

      // Performance Optimization: Early return if pulse is in inactive ranges to save CPU cycles.
      if ((pulse > 300 && pulse <= 600) || pulse < -300) return;

      setECGData((prevECGData) => {
        const now = Date.now();
        let newECGData;

        if (pulse >= -300 && pulse <= 300) {
          newECGData = [...prevECGData, { x: now, y: 0 }];
        } else if (pulse > 600) {
          // Performance Optimization: Use the hoisted ECG_WAVEFORM_PATTERN to reduce allocations.
          const pulseArray = ECG_WAVEFORM_PATTERN.map(point => ({
            x: now + point.offset,
            y: point.y
          }));
          newECGData = [...prevECGData, ...pulseArray];
        } else {
          // Fallback: ensures stability.
          return prevECGData;
        }

        // Performance Optimization: Enforce sliding window to prevent unbounded array growth and memory leaks.
        if (newECGData.length > 1000) {
          return newECGData.slice(-1000);
        }
        return newECGData;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []); // Stable interval, no churn

  return (
    <>
      <div className="px-8">
        <p>
          Device status:{" "}
          <span className="text-green-500">
            {data.status ? "Online" : "Offline"}
          </span>
        </p>
      </div>

      {!data.status && (
        <div className="fixed flex md:p-0 p-2 flex-col insert-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full">
          <div className="relative top-20 md:mx-auto flex justify-between items-center flex-col w-auto md:w-1/4 h-auto rounded-lg shadow-xl p-2 bg-gray1 dark:bg-gray6">
            <h1 className="text-base mt-2 mx-4 text-gray7 font-semibold text-center">
              Device is offline
            </h1>
            <p className="mx-4 pb-8">
              Please make sure your device is connected to WiFi.
            </p>
            <Image
              src="/offline.gif"
              alt="Device offline animation"
              width={200}
              height={200}
            />
          </div>
        </div>
      )}
      <div className="w-full h-full py-2">
        <div className="flex flex-col md:flex-row gap-4 mx-2 md:mx-8 text-gray6 dark:text-gray1">
          <div className="basis-3/4 flex flex-col w-full overflow-hidden rounded-lg shadow-xs bg-white dark:bg-gray-800">
            <div className="basis-1/12">
              <h2 className="basis-1/4 p-2">
                Heart Rhythm <span>{"( - )"}</span>
              </h2>
            </div>
            <div className="basis-11/12">
              {!data.status ? (
                <div className="h-400"></div>
              ) : (
                <ApexCharts
                  options={CHART_OPTIONS}
                  series={[{ data: ecgData }]}
                  type="line"
                  height={450}
                />
              )}
            </div>
          </div>
          <div className="basis-1/4 flex flex-col gap-4">
            {/* Your BPM, SPO2, and Temperature cards here, unchanged */}
          </div>
        </div>
      </div>
    </>
  );
}
