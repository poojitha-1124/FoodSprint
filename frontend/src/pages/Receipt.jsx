import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import html2pdf from "html2pdf.js";

const Receipt = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [receiptData, setReceiptData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const receiptRef = useRef();

  useEffect(() => {
    const fetchReceipt = async () => {
      try {
        const response = await axios.get(`http://localhost:4000/orders/receipt/${orderId}`);
        setReceiptData(response.data);
      } catch (err) {
        console.error("Error fetching receipt:", err);
        setError("Failed to load receipt details.");
      } finally {
        setLoading(false);
      }
    };
    fetchReceipt();
  }, [orderId]);

  const handleDownloadPDF = () => {
    const element = receiptRef.current;
    const opt = {
      margin: 0.5,
      filename: `FoodSprint_Receipt_Order_${orderId}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) return <div className="text-center mt-20 text-xl font-semibold">Loading Receipt...</div>;
  if (error) return <div className="text-center mt-20 text-red-500 font-semibold">{error}</div>;
  if (!receiptData) return null;

  const { order, items } = receiptData;

  // Assuming delivery fee is consistently 40 as seen in PaymentConfirmation
  const deliveryFee = 40;
  const subtotal = order.total_price - deliveryFee;

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center">
      {/* Action Buttons */}
      <div className="w-full max-w-2xl flex justify-between mb-6 no-print">
        <button onClick={() => navigate("/")} className="text-blue-600 hover:underline">
          &larr; Back to Home
        </button>
        <div className="space-x-4">
          <button onClick={handlePrint} className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition shadow">
            Print
          </button>
          <button onClick={handleDownloadPDF} className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition shadow">
            Download PDF
          </button>
        </div>
      </div>

      {/* Receipt Card */}
      <div 
        ref={receiptRef}
        className="bg-white w-full max-w-2xl p-10 rounded-lg shadow-xl border-t-8 border-purple-600"
      >
        <div className="flex justify-between items-center border-b pb-6 mb-6">
          <div>
            <h1 className="text-3xl font-extrabold text-purple-700 tracking-wide">FoodSprint</h1>
            <p className="text-gray-500 mt-1 font-semibold">Order #{order.id}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-gray-500 mb-1">DATE</p>
            <p className="font-medium text-gray-800">{new Date(order.created_at).toLocaleString()}</p>
            {order.scheduled_delivery_time && (
              <div className="mt-4">
                <p className="text-sm font-bold text-purple-600 mb-1 tracking-wide">SCHEDULED FOR:</p>
                <p className="font-semibold text-gray-900 bg-purple-100 inline-block px-3 py-1 rounded">
                  {new Date(order.scheduled_delivery_time).toLocaleString()}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-2">BILLED TO</p>
            <p className="font-bold text-gray-800">{order.customer_name}</p>
            <p className="text-gray-600">{order.customer_email}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-gray-500 mb-2">SHIPPED TO</p>
            <p className="text-gray-600">{order.delivery_address}</p>
          </div>
        </div>

        {/* Items Table */}
        <div className="mb-8">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="py-2 text-gray-600 uppercase text-xs tracking-wider">Item</th>
                <th className="py-2 text-center text-gray-600 uppercase text-xs tracking-wider">Qty</th>
                <th className="py-2 text-right text-gray-600 uppercase text-xs tracking-wider">Price</th>
                <th className="py-2 text-right text-gray-600 uppercase text-xs tracking-wider">Amount</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, idx) => (
                <tr key={idx} className="border-b border-gray-100">
                  <td className="py-3 text-gray-800 font-medium">{item.item_name}</td>
                  <td className="py-3 text-center text-gray-600">{item.quantity}</td>
                  <td className="py-3 text-right text-gray-600">₹ {item.price}</td>
                  <td className="py-3 text-right text-gray-800 font-semibold">₹ {item.price * item.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end text-right">
          <div className="w-1/2">
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="font-semibold text-gray-600">Subtotal</span>
              <span className="text-gray-800">₹ {subtotal}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="font-semibold text-gray-600">Delivery Fee</span>
              <span className="text-gray-800">₹ {deliveryFee}</span>
            </div>
            <div className="flex justify-between py-3 text-xl font-bold text-purple-700">
              <span>Total</span>
              <span>₹ {order.total_price}</span>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-6 border-t text-center text-gray-400 text-sm">
          <p>Thank you for ordering with FoodSprint!</p>
          <p className="mt-1">If you have any questions, contact support at <span className="font-medium text-gray-500">help@foodsprint.com</span></p>
        </div>
      </div>
      
      {/* Hide elements when actually printing natively via browser */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white; }
          .shadow-xl { box-shadow: none !important; border: 1px solid #eee; }
        }
      `}</style>
    </div>
  );
};

export default Receipt;
