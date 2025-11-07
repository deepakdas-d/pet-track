import React, { useState, useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  Polyline,
  Marker,
  Tooltip,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const gpsData = [
  {
    lat: 12.9716,
    lon: 77.5946,
    time: "2025-10-27T08:00:00Z",
    speed: 0.0,
    activity: "resting",
  },
  {
    lat: 12.9721,
    lon: 77.5951,
    time: "2025-10-27T08:04:00Z",
    speed: 1.5,
    activity: "walking",
  },
  {
    lat: 12.9731,
    lon: 77.5959,
    time: "2025-10-27T08:10:00Z",
    speed: 4.5,
    activity: "running",
  },
  {
    lat: 12.9744,
    lon: 77.5967,
    time: "2025-10-27T08:18:00Z",
    speed: 1.8,
    activity: "walking",
  },
  {
    lat: 12.9754,
    lon: 77.5974,
    time: "2025-10-27T08:24:00Z",
    speed: 4.2,
    activity: "running",
  },
  {
    lat: 12.9766,
    lon: 77.5982,
    time: "2025-10-27T08:30:00Z",
    speed: 2.5,
    activity: "walking",
  },
  {
    lat: 12.9779,
    lon: 77.599,
    time: "2025-10-27T08:36:00Z",
    speed: 4.5,
    activity: "running",
  },
  {
    lat: 12.979,
    lon: 77.5997,
    time: "2025-10-27T08:42:00Z",
    speed: 1.5,
    activity: "resting",
  },
  {
    lat: 12.9808,
    lon: 77.6008,
    time: "2025-10-27T08:52:00Z",
    speed: 4.2,
    activity: "running",
  },
  {
    lat: 12.9716,
    lon: 77.5946,
    time: "2025-10-27T08:00:00Z",
    speed: 0.0,
    activity: "resting",
  },
  {
    lat: 12.9718,
    lon: 77.59485,
    time: "2025-10-27T08:02:00Z",
    speed: 1.2,
    activity: "walking",
  },
  {
    lat: 12.9721,
    lon: 77.5951,
    time: "2025-10-27T08:04:00Z",
    speed: 1.5,
    activity: "walking",
  },
  {
    lat: 12.9724,
    lon: 77.5954,
    time: "2025-10-27T08:06:00Z",
    speed: 2.0,
    activity: "walking",
  },
  {
    lat: 12.9727,
    lon: 77.59565,
    time: "2025-10-27T08:08:00Z",
    speed: 3.2,
    activity: "running",
  },
  {
    lat: 12.9731,
    lon: 77.5959,
    time: "2025-10-27T08:10:00Z",
    speed: 4.5,
    activity: "running",
  },
  {
    lat: 12.9735,
    lon: 77.59615,
    time: "2025-10-27T08:12:00Z",
    speed: 3.8,
    activity: "running",
  },
  {
    lat: 12.9738,
    lon: 77.5963,
    time: "2025-10-27T08:14:00Z",
    speed: 2.1,
    activity: "walking",
  },
  {
    lat: 12.9741,
    lon: 77.59645,
    time: "2025-10-27T08:16:00Z",
    speed: 1.2,
    activity: "resting",
  },
  {
    lat: 12.9744,
    lon: 77.5967,
    time: "2025-10-27T08:18:00Z",
    speed: 1.8,
    activity: "walking",
  },
  {
    lat: 12.9747,
    lon: 77.59695,
    time: "2025-10-27T08:20:00Z",
    speed: 2.0,
    activity: "walking",
  },
  {
    lat: 12.975,
    lon: 77.5972,
    time: "2025-10-27T08:22:00Z",
    speed: 3.1,
    activity: "running",
  },
  {
    lat: 12.9754,
    lon: 77.5974,
    time: "2025-10-27T08:24:00Z",
    speed: 4.2,
    activity: "running",
  },
  {
    lat: 12.9758,
    lon: 77.59765,
    time: "2025-10-27T08:26:00Z",
    speed: 3.0,
    activity: "walking",
  },
  {
    lat: 12.9762,
    lon: 77.5979,
    time: "2025-10-27T08:28:00Z",
    speed: 1.8,
    activity: "resting",
  },
  {
    lat: 12.9766,
    lon: 77.5982,
    time: "2025-10-27T08:30:00Z",
    speed: 2.5,
    activity: "walking",
  },
  {
    lat: 12.977,
    lon: 77.5985,
    time: "2025-10-27T08:32:00Z",
    speed: 3.0,
    activity: "walking",
  },
  {
    lat: 12.9774,
    lon: 77.5987,
    time: "2025-10-27T08:34:00Z",
    speed: 3.8,
    activity: "running",
  },
  {
    lat: 12.9779,
    lon: 77.599,
    time: "2025-10-27T08:36:00Z",
    speed: 4.5,
    activity: "running",
  },
  {
    lat: 12.9783,
    lon: 77.5992,
    time: "2025-10-27T08:38:00Z",
    speed: 4.2,
    activity: "running",
  },
  {
    lat: 12.9787,
    lon: 77.59945,
    time: "2025-10-27T08:40:00Z",
    speed: 2.4,
    activity: "walking",
  },
  {
    lat: 12.979,
    lon: 77.5997,
    time: "2025-10-27T08:42:00Z",
    speed: 1.5,
    activity: "resting",
  },
  {
    lat: 12.9793,
    lon: 77.5999,
    time: "2025-10-27T08:44:00Z",
    speed: 1.9,
    activity: "walking",
  },
  {
    lat: 12.9796,
    lon: 77.6001,
    time: "2025-10-27T08:46:00Z",
    speed: 2.5,
    activity: "walking",
  },
  {
    lat: 12.98,
    lon: 77.6003,
    time: "2025-10-27T08:48:00Z",
    speed: 3.0,
    activity: "running",
  },
  {
    lat: 12.9804,
    lon: 77.6005,
    time: "2025-10-27T08:50:00Z",
    speed: 3.8,
    activity: "running",
  },
  {
    lat: 12.9808,
    lon: 77.6008,
    time: "2025-10-27T08:52:00Z",
    speed: 4.2,
    activity: "running",
  },
  {
    lat: 12.9811,
    lon: 77.601,
    time: "2025-10-27T08:54:00Z",
    speed: 3.2,
    activity: "walking",
  },
  {
    lat: 12.9814,
    lon: 77.6012,
    time: "2025-10-27T08:56:00Z",
    speed: 2.1,
    activity: "resting",
  },
  {
    lat: 12.9817,
    lon: 77.60145,
    time: "2025-10-27T08:58:00Z",
    speed: 1.8,
    activity: "walking",
  },
  {
    lat: 12.9821,
    lon: 77.6017,
    time: "2025-10-27T09:00:00Z",
    speed: 2.5,
    activity: "walking",
  },
  {
    lat: 12.9825,
    lon: 77.6019,
    time: "2025-10-27T09:02:00Z",
    speed: 3.8,
    activity: "running",
  },
  {
    lat: 12.9828,
    lon: 77.60215,
    time: "2025-10-27T09:04:00Z",
    speed: 4.1,
    activity: "running",
  },
  {
    lat: 12.9832,
    lon: 77.6024,
    time: "2025-10-27T09:06:00Z",
    speed: 3.4,
    activity: "walking",
  },
  {
    lat: 12.9836,
    lon: 77.6026,
    time: "2025-10-27T09:08:00Z",
    speed: 2.1,
    activity: "resting",
  },
  {
    lat: 12.9839,
    lon: 77.6029,
    time: "2025-10-27T09:10:00Z",
    speed: 1.8,
    activity: "walking",
  },
  {
    lat: 12.9843,
    lon: 77.6031,
    time: "2025-10-27T09:12:00Z",
    speed: 2.7,
    activity: "walking",
  },
  {
    lat: 12.9847,
    lon: 77.6033,
    time: "2025-10-27T09:14:00Z",
    speed: 3.2,
    activity: "running",
  },
  {
    lat: 12.9851,
    lon: 77.60355,
    time: "2025-10-27T09:16:00Z",
    speed: 4.3,
    activity: "running",
  },
  {
    lat: 12.9855,
    lon: 77.6038,
    time: "2025-10-27T09:18:00Z",
    speed: 3.7,
    activity: "running",
  },
  {
    lat: 12.9716,
    lon: 77.5946,
    time: "2025-10-27T08:00:00Z",
    speed: 0.0,
    activity: "resting",
  },

  // 08:02 – Walks toward the garden fence
  {
    lat: 12.97185,
    lon: 77.5948,
    time: "2025-10-27T08:02:00Z",
    speed: 0.9,
    activity: "walking",
  },

  // 08:04 – Sniffs around the flower bed (small circle)
  {
    lat: 12.972,
    lon: 77.59505,
    time: "2025-10-27T08:04:00Z",
    speed: 1.2,
    activity: "walking",
  },
  {
    lat: 12.97205,
    lon: 77.5952,
    time: "2025-10-27T08:05:00Z",
    speed: 1.0,
    activity: "walking",
  },
  {
    lat: 12.97195,
    lon: 77.5953,
    time: "2025-10-27T08:06:00Z",
    speed: 0.8,
    activity: "walking",
  },
  {
    lat: 12.9718,
    lon: 77.59515,
    time: "2025-10-27T08:07:00Z",
    speed: 1.1,
    activity: "walking",
  },

  // 08:08 – Rest under a bush
  {
    lat: 12.97175,
    lon: 77.595,
    time: "2025-10-27T08:08:00Z",
    speed: 0.0,
    activity: "resting",
  },

  // 08:10 – Chases a butterfly, quick run
  {
    lat: 12.9722,
    lon: 77.5955,
    time: "2025-10-27T08:10:00Z",
    speed: 3.8,
    activity: "running",
  },
  {
    lat: 12.9726,
    lon: 77.5959,
    time: "2025-10-27T08:11:00Z",
    speed: 4.2,
    activity: "running",
  },

  // 08:12 – Slows down, walks to the neighbour’s wall
  {
    lat: 12.9729,
    lon: 77.5962,
    time: "2025-10-27T08:12:00Z",
    speed: 1.5,
    activity: "walking",
  },

  // 08:14 – Jumps on the wall, then hops down (loop)
  {
    lat: 12.9731,
    lon: 77.5964,
    time: "2025-10-27T08:14:00Z",
    speed: 2.0,
    activity: "walking",
  },
  {
    lat: 12.97325,
    lon: 77.5963,
    time: "2025-10-27T08:15:00Z",
    speed: 1.8,
    activity: "walking",
  },
  {
    lat: 12.97315,
    lon: 77.5961,
    time: "2025-10-27T08:16:00Z",
    speed: 1.6,
    activity: "walking",
  },

  // 08:18 – Rest on the warm pavement
  {
    lat: 12.973,
    lon: 77.596,
    time: "2025-10-27T08:18:00Z",
    speed: 0.0,
    activity: "resting",
  },

  // 08:20 – Walks across the street, then circles back
  {
    lat: 12.9733,
    lon: 77.5963,
    time: "2025-10-27T08:20:00Z",
    speed: 1.3,
    activity: "walking",
  },
  {
    lat: 12.97355,
    lon: 77.59655,
    time: "2025-10-27T08:22:00Z",
    speed: 1.1,
    activity: "walking",
  },
  {
    lat: 12.9737,
    lon: 77.5967,
    time: "2025-10-27T08:23:00Z",
    speed: 0.9,
    activity: "walking",
  },
  {
    lat: 12.9736,
    lon: 77.5969,
    time: "2025-10-27T08:24:00Z",
    speed: 1.2,
    activity: "walking",
  },
  {
    lat: 12.9734,
    lon: 77.5968,
    time: "2025-10-27T08:25:00Z",
    speed: 1.0,
    activity: "walking",
  },

  // 08:26 – Sees a bird, short sprint
  {
    lat: 12.9738,
    lon: 77.5972,
    time: "2025-10-27T08:26:00Z",
    speed: 4.5,
    activity: "running",
  },
  {
    lat: 12.9742,
    lon: 77.5976,
    time: "2025-10-27T08:27:00Z",
    speed: 4.8,
    activity: "running",
  },

  // 08:28 – Stops, looks around
  {
    lat: 12.9743,
    lon: 77.5977,
    time: "2025-10-27T08:28:00Z",
    speed: 0.0,
    activity: "resting",
  },

  // 08:30 – Wanders to the back‑yard fence
  {
    lat: 12.9745,
    lon: 77.5979,
    time: "2025-10-27T08:30:00Z",
    speed: 1.4,
    activity: "walking",
  },

  // 08:32 – Circles the tree (small loop)
  {
    lat: 12.9747,
    lon: 77.5981,
    time: "2025-10-27T08:32:00Z",
    speed: 1.0,
    activity: "walking",
  },
  {
    lat: 12.9748,
    lon: 77.5983,
    time: "2025-10-27T08:33:00Z",
    speed: 0.9,
    activity: "walking",
  },
  {
    lat: 12.97465,
    lon: 77.5984,
    time: "2025-10-27T08:34:00Z",
    speed: 0.8,
    activity: "walking",
  },
  {
    lat: 12.9745,
    lon: 77.59825,
    time: "2025-10-27T08:35:00Z",
    speed: 1.1,
    activity: "walking",
  },

  // 08:36 – Rest under the tree shade
  {
    lat: 12.9744,
    lon: 77.5981,
    time: "2025-10-27T08:36:00Z",
    speed: 0.0,
    activity: "resting",
  },

  // 08:38 – Walks to the side‑gate
  {
    lat: 12.9742,
    lon: 77.5979,
    time: "2025-10-27T08:38:00Z",
    speed: 1.2,
    activity: "walking",
  },

  // 08:40 – Quick dash through the open gate
  {
    lat: 12.974,
    lon: 77.5976,
    time: "2025-10-27T08:40:00Z",
    speed: 3.5,
    activity: "running",
  },

  // 08:42 – Stops at the neighbour’s porch
  {
    lat: 12.9738,
    lon: 77.5974,
    time: "2025-10-27T08:42:00Z",
    speed: 0.0,
    activity: "resting",
  },

  // 08:44 – Walks back home (zig‑zag)
  {
    lat: 12.9736,
    lon: 77.5972,
    time: "2025-10-27T08:44:00Z",
    speed: 1.1,
    activity: "walking",
  },
  {
    lat: 12.9734,
    lon: 77.597,
    time: "2025-10-27T08:46:00Z",
    speed: 1.0,
    activity: "walking",
  },
  {
    lat: 12.9732,
    lon: 77.5968,
    time: "2025-10-27T08:48:00Z",
    speed: 0.9,
    activity: "walking",
  },

  // 08:50 – Finally back home, curls up
  {
    lat: 12.9716,
    lon: 77.5946,
    time: "2025-10-27T08:50:00Z",
    speed: 0.0,
    activity: "resting",
  },
  {
    lat: 12.9858,
    lon: 77.604,
    time: "2025-10-27T09:20:00Z",
    speed: 3.0,
    activity: "walking",
  },
  {
    lat: 12.9861,
    lon: 77.6042,
    time: "2025-10-27T09:22:00Z",
    speed: 2.0,
    activity: "resting",
  },
  {
    lat: 12.9864,
    lon: 77.60445,
    time: "2025-10-27T09:24:00Z",
    speed: 1.9,
    activity: "walking",
  },
  {
    lat: 12.9867,
    lon: 77.6047,
    time: "2025-10-27T09:26:00Z",
    speed: 2.3,
    activity: "walking",
  },
  {
    lat: 12.9871,
    lon: 77.6049,
    time: "2025-10-27T09:28:00Z",
    speed: 3.5,
    activity: "running",
  },
  {
    lat: 12.9874,
    lon: 77.60515,
    time: "2025-10-27T09:30:00Z",
    speed: 3.9,
    activity: "running",
  },
  {
    lat: 12.9878,
    lon: 77.6054,
    time: "2025-10-27T09:32:00Z",
    speed: 3.2,
    activity: "walking",
  },
  {
    lat: 12.9881,
    lon: 77.60565,
    time: "2025-10-27T09:34:00Z",
    speed: 1.8,
    activity: "resting",
  },
  {
    lat: 12.9885,
    lon: 77.6059,
    time: "2025-10-27T09:36:00Z",
    speed: 2.5,
    activity: "walking",
  },
];

function ZoomListener({ setZoom }) {
  useMapEvents({
    zoomend: (e) => {
      setZoom(e.target.getZoom());
    },
  });
  return null;
}

export default function AnimalTrackMap() {
  const [zoom, setZoom] = useState(14);
  const points = useMemo(() => gpsData.map((p) => [p.lat, p.lon]), []);

  // Dynamic icon scaling based on zoom
  const createIcon = (size) =>
    new L.Icon({
      iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
      iconSize: [size, size],
      iconAnchor: [size / 2, size],
      popupAnchor: [0, -size / 2],
    });

  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <MapContainer
        center={points[0]}
        zoom={zoom}
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          url="https://api.maptiler.com/maps/streets/{z}/{x}/{y}.png?key=ojJM71pH3JBwPp0uDehG"
          attribution='&copy; <a href="https://www.maptiler.com/">MapTiler</a>'
        />

        <ZoomListener setZoom={setZoom} />

        {/* Draw track line */}
        <Polyline positions={points} color="blue" weight={4} />

        {/* Dynamic markers */}
        {gpsData.map((point, index) => {
          const size = Math.min(Math.max(zoom * 2.5, 15), 60);
          return (
            <Marker
              key={index}
              position={[point.lat, point.lon]}
              icon={createIcon(size)}
            >
              <Tooltip
                direction="top"
                offset={[0, -size / 2]}
                permanent={false}
              >
                <div>
                  <strong>{point.time}</strong>
                  <br />
                  Speed: {point.speed} km/h
                  <br />
                  Activity: {point.activity}
                </div>
              </Tooltip>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
