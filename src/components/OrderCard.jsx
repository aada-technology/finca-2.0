import React from 'react';

export default function OrderCard({ order }) {
  if (!order) return null;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold">Order #{order.id}</h3>
        <span className={`px-3 py-1 rounded-full text-sm ${
          order.status === 'completed' ? 'bg-green-100 text-green-800' :
          order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {order.status}
        </span>
      </div>
      <div className="space-y-2">
        <p><span className="font-medium">Date:</span> {order.date}</p>
        <p><span className="font-medium">Total:</span> ${order.total}</p>
        {order.items && (
          <div>
            <p className="font-medium mb-2">Items:</p>
            <ul className="list-disc list-inside">
              {order.items.map((item, index) => (
                <li key={index}>{item.name} - {item.quantity}x</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

