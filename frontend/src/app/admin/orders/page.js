'use client';
import { useEffect, useState } from 'react';
import { FaTruck, FaClock, FaCheckCircle, FaTimesCircle } from "react-icons/fa";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/orders?isAdmin=true');
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error("❌ Failed to fetch orders:", error);
    }
  };

  // 🏷️ เพิ่มสีและไอคอนสำหรับสถานะออเดอร์
  const getStatusBadge = (status) => {
    switch (status) {
      case "Pending":
        return <span className="flex items-center justify-center bg-yellow-300 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold"><FaClock className="mr-2"/> Pending</span>;
      case "Shipped":
        return <span className="flex items-center justify-center bg-blue-300 text-blue-900 px-3 py-1 rounded-full text-sm font-semibold"><FaTruck className="mr-2"/> Shipped</span>;
      case "Completed":
        return <span className="flex items-center justify-center bg-green-300 text-green-900 px-3 py-1 rounded-full text-sm font-semibold"><FaCheckCircle className="mr-2"/> Completed</span>;
      case "Canceled":
        return <span className="flex items-center justify-center bg-red-300 text-red-900 px-3 py-1 rounded-full text-sm font-semibold"><FaTimesCircle className="mr-2"/> Canceled</span>;
      default:
        return <span className="px-3 py-1 bg-gray-300 text-gray-900 rounded-full text-sm font-semibold">Unknown</span>;
    }
  };

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6 text-gray-800"> Manage Orders</h1>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse bg-white shadow-lg rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-[#d4a373] text-white text-lg">
              <th className="p-4">ID</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Total</th>
              <th className="p-4">Status</th>
              <th className="p-4">Shipping</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={order.id} className={`text-center ${index % 2 === 0 ? "bg-gray-50" : "bg-white"} hover:bg-gray-100 transition`}>
                <td className="p-4 font-semibold">{order.id}</td>
                <td className="p-4">{order.customerName}</td>
                <td className="p-4 text-green-600 font-bold">${order.totalPrice}</td>
                <td className="p-4">{getStatusBadge(order.status)}</td>
                <td className="p-4">{order.deliveryMethod}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
