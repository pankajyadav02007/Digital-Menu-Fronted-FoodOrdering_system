import React, { useEffect, useRef } from "react";

export default function TrackingMap({ driverLoc, customerLoc }) {
  const mapEl = useRef();

  useEffect(() => {
    if (!driverLoc) return;
    // If Google Maps present
    if (window.google && mapEl.current) {
      if (!mapEl.current.map) {
        mapEl.current.map = new window.google.maps.Map(mapEl.current, {
          center: driverLoc,
          zoom: 14,
        });
      }
      if (!mapEl.current.driverMark) {
        mapEl.current.driverMark = new window.google.maps.Marker({
          position: driverLoc,
          map: mapEl.current.map,
          title: "Driver",
        });
      } else mapEl.current.driverMark.setPosition(driverLoc);

      if (!mapEl.current.custMark && customerLoc) {
        mapEl.current.custMark = new window.google.maps.Marker({
          position: customerLoc,
          map: mapEl.current.map,
          title: "You",
          icon: {
            path: window.google.maps.SymbolPath.CIRCLE,
            scale: 6,
            fillColor: "#2563eb",
            fillOpacity: 1,
            strokeWeight: 0,
          },
        });
      }
      mapEl.current.map.panTo(driverLoc);
    }
  }, [driverLoc, customerLoc]);

  return (
    <div
      style={{
        height: 320,
        borderRadius: 10,
        overflow: "hidden",
        border: "1px solid rgba(14,165,233,0.06)",
      }}
    >
      {window.google ? (
        <div ref={mapEl} style={{ height: "100%" }}></div>
      ) : (
        <div className="map-placeholder">
          {driverLoc ? (
            <div>
              Driver: {driverLoc.lat.toFixed(4)}, {driverLoc.lng.toFixed(4)}
            </div>
          ) : (
            <div>Waiting for driver location...</div>
          )}
        </div>
      )}
    </div>
  );
}
