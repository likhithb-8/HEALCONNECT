import { useState, useEffect, useRef } from "react";
import { onSnapshot, doc } from "firebase/firestore";
import { db } from "@lib/firebase";
import dynamic from "next/dynamic";
import Image from "next/image";
const ApexCharts = dynamic(() => import("react-apexcharts"), { ssr: false });

// Performance: Hoisted static chart options to prevent redundant allocations during re-renders.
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

// Performance: Hoisted static waveform pattern to avoid object creation inside the high-frequency interval.
const ECG_WAVEFORM_PATTERN = [
  { dx: 0, y: 64 }, { dx: 5, y: 168 }, { dx: 10, y: 220 }, { dx: 15, y: 350 },
  { dx: 20, y: 550 }, { dx: 25, y: 880 }, { dx: 30, y: 520 }, { dx: 35, y: 320 },
  { dx: 40, y: 150 }, { dx: 45, y: 80 }, { dx: 50, y: 50 }, { dx: 55, y: 20 },
  { dx: 60, y: 10 }, { dx: 65, y: 15 }, { dx: 70, y: 10 }, { dx: 75, y: -10 },
  { dx: 80, y: -50 }, { dx: 85, y: -150 }, { dx: 90, y: -350 }, { dx: 95, y: -750 },
  { dx: 100, y: -1150 }, { dx: 105, y: -1520 }, { dx: 110, y: -1150 }, { dx: 115, y: -650 },
  { dx: 120, y: -350 }, { dx: 125, y: -150 }, { dx: 130, y: -80 }, { dx: 135, y: -50 },
  { dx: 140, y: -20 }, { dx: 145, y: -30 }, { dx: 150, y: -20 }, { dx: 155, y: -40 },
  { dx: 160, y: -30 }, { dx: 165, y: -40 }
];

export default function ECGMonitor() {
  const [data, setData] = useState({});
  const [deviceStatus, setDeviceStatus] = useState(false);
  const [ecgData, setECGData] = useState([{ x: Date.now(), y: 0 }]);

  // Use ref to track pulse without triggering interval resets
  const pulseRef = useRef(0);

  useEffect(() => {
    const docRef = doc(db, "devices", "0001");

    // Get real-time updates (onSnapshot handles initial data too)
    const unsubscribe = onSnapshot(docRef, (doc) => {
      if (doc.exists()) {
        const docData = doc.data();
        setData(docData); // Fixed: simplified object spread
        setDeviceStatus(docData.status);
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
      const now = Date.now(); // Performance: Capture base timestamp once per tick

      setECGData((prevECGData) => {
        // Optimization: Early return if no changes needed or if data is invalid (avoiding cloning)
        if (pulse === undefined || (pulse <= 600 && (pulse < -300 || pulse > 300))) {
          return prevECGData;
        }

        const newECGData = [...prevECGData];

        if (pulse >= -300 && pulse <= 300) {
          newECGData.push({ x: now, y: 0 });
        } else {
          // Optimized pulse generation using pre-defined pattern and single base timestamp
          for (let i = 0; i < ECG_WAVEFORM_PATTERN.length; i++) {
            const point = ECG_WAVEFORM_PATTERN[i];
            newECGData.push({ x: now + point.dx, y: point.y });
          }
        }

        // Maintain fixed sliding window for performance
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

      {!deviceStatus && (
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
              {!deviceStatus ? (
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
