import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

const AddToCart = () => {
  const location = useLocation();
  const { items, totalAmount } = location.state || { items: [], totalAmount: 0 };
  console.log('Received items:', items);
  console.log('Received totalAmount:', totalAmount);
  // Use items and totalAmount directly from navigation state
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [orderConfirm, setOrderConfirm] = useState(false);

  // Price summary (example values)
  const rate = (items[0]?.mrp && !isNaN(items[0]?.mrp)) ? items[0].mrp : 0;
  const offerPrice = (items[0]?.offerPrice && !isNaN(items[0]?.offerPrice)) ? items[0].offerPrice : 0;
  const salesPrice = (items[0]?.price && !isNaN(items[0]?.price)) ? items[0].price : 0;

  // Update quantity and total
  const handleQuantityChange = (change) => {
    const newQty = Math.max(1, quantity + change);
    setQuantity(newQty);
    // If you want to update items array, you can do so here
  };

  // OTP input handler
  const handleOtpChange = (idx, value) => {
    if (/^\d?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[idx] = value;
      setOtp(newOtp);
    }
  };

  return (
    <div className="min-h-screen w-full bg-white">
      {/* Header */}
      <div className="bg-red-600 text-white px-6 py-4">
        <h2 className="text-2xl font-bold">Checkout</h2>
      </div>

      {/* Product List Card */}
      <div className="p-6">
        {items.length > 0 && items.map((item, idx) => (
          <div key={item._id || idx} className="bg-white border rounded shadow flex flex-col md:flex-row items-center justify-between p-4 mb-6">
            <div className="flex-1">
              <div className="font-bold text-red-700 text-lg mb-1">{item.name}</div>
              <div className="text-green-700 font-bold">Qty: {item.quantity}</div>
            </div>
            <div className="font-bold text-pink-600 text-lg">Rs. {Number(item.amount).toFixed(2)}</div>
          </div>
        ))}

        {/* Form Fields */}
        <form className="space-y-6">
          <div className="flex gap-4">
            <input type="text" className="border rounded w-full p-3" placeholder="Mobileno" value={mobile} onChange={e => setMobile(e.target.value)} />
            <button type="button" className="border rounded px-6 py-2 text-green-700 font-bold">GET OTP</button>
          </div>

          <div>
            <label className="block font-bold mb-2 text-gray-700">ENTER OTP HERE :</label>
            <div className="flex gap-2">
              {otp.map((val, idx) => (
                <input key={idx} type="text" maxLength={1} className="border rounded w-12 h-12 text-center text-lg" value={val} onChange={e => handleOtpChange(idx, e.target.value)} />
              ))}
            </div>
          </div>

          <input type="text" className="border rounded w-full p-3" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
          <input type="email" className="border rounded w-full p-3" placeholder="E-mail" value={email} onChange={e => setEmail(e.target.value)} />
          <input type="text" className="border rounded w-full p-3" placeholder="State" value={state} onChange={e => setState(e.target.value)} />
          <input type="text" className="border rounded w-full p-3" placeholder="Delivery City" value={city} onChange={e => setCity(e.target.value)} />
          <textarea className="border rounded w-full p-3" placeholder="Address" value={address} onChange={e => setAddress(e.target.value)} />

          {/* Price Summary */}
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-xs text-gray-500">Rate</label>
              <input type="text" className="border rounded w-full p-2" value={rate.toFixed(2)} readOnly />
            </div>
            <div className="flex-1">
              <label className="block text-xs text-gray-500">Offer Price</label>
              <input type="text" className="border rounded w-full p-2" value={offerPrice.toFixed(2)} readOnly />
            </div>
            <div className="flex-1">
              <label className="block text-xs text-gray-500">Sales Price</label>
              <input type="text" className="border rounded w-full p-2" value={salesPrice.toFixed(2)} readOnly />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" checked={orderConfirm} onChange={e => setOrderConfirm(e.target.checked)} />
            <label className="text-gray-700">Order Confirm?</label>
          </div>

          <div className="flex gap-4">
            <button type="submit" className="bg-black text-white px-6 py-2 rounded font-bold">SUBMIT</button>
            <button type="button" className="border border-green-700 text-green-700 px-6 py-2 rounded font-bold">CLOSE</button>
          </div>
        </form>
        {/* Total Amount Display */}
        <div className="mt-8 flex justify-end">
          <span className="text-xl font-bold text-white bg-gradient-to-r from-teal-500 to-blue-600 px-4 py-2 rounded-xl shadow border border-teal-300">
            Total Amount: ₹ {Number(totalAmount).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AddToCart;
