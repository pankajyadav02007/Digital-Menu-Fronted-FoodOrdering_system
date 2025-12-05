import React from "react";

export default function MenuCard({ item, onAdd }) {
  return (
    <div className="menu-item border p-2 rounded shadow-sm flex items-start gap-3">
      {/* Thumbnail / Image */}
      <div className="thumb w-16 h-16 bg-gray-200 flex items-center justify-center rounded">
        {item.image_url ? (
          <img
            src={item.image_url}
            alt={item.name}
            className="w-full h-full object-cover rounded"
          />
        ) : (
          <span className="text-xl font-bold">{item.name[0]}</span>
        )}
      </div>

      {/* Info */}
      <div className="info flex-1">
        <div className="font-semibold">{item.name}</div>
        <div className="text-sm text-gray-600">{item.description}</div>
      </div>

      {/* Price & Add button */}
      <div className="text-right flex flex-col items-end">
        <div className="font-bold">₹{item.price}</div>
        <button
          className="btn mt-2 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
          onClick={() => onAdd(item)}
        >
          Add
        </button>
      </div>
    </div>
  );
}
