import React, { useState } from 'react';
import { Upload } from 'lucide-react';

const PaymentConfirmation = () => {
  const [formData, setFormData] = useState({
    orderType: '',
    orderNo: '',
    utrNo: '',
    mobile: '',
    screenshot: null
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    setFormData(prev => ({
      ...prev,
      screenshot: file
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData();
    form.append('orderType', formData.orderType);
    form.append('orderNo', formData.orderNo);
    form.append('utrNo', formData.utrNo);
    form.append('mobile', formData.mobile);
    if (formData.screenshot) {
      form.append('screenshot', formData.screenshot);
    }
    try {
      const res = await fetch('http://localhost:7500/api/payment', {
        method: 'POST',
        body: form,
      });
      const data = await res.json();
      if (data.success) {
        alert('Payment confirmation submitted!');
        // Optionally reset form or redirect
      } else {
        alert('Error: ' + (data.error || 'Submission failed'));
      }
    } catch (err) {
      alert('Network error: ' + err.message);
    }
  };

  return (
    <div className="min-h-screen min-w-screen bg-gray-50">
      {/* Header */}
      <div className="bg-green-600 text-white px-4 py-2">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-2">
            <button className="border border-white px-3 py-1 text-xs">DOWNLOAD PRICE LIST</button>
          </div>
          <div className="flex gap-2 items-center">
            <button className="border border-white px-3 py-1 text-xs">PAYMENT CONFIRMATION</button>
            <div className="w-6 h-6 bg-red-600 rounded"></div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <div className="flex gap-2 flex-wrap">
              <button className="bg-pink-500 text-white px-3 py-1 text-xs">RETAIL PRICE</button>
              <button className="bg-pink-500 text-white px-3 py-1 text-xs">FAMILY PACK</button>
              <button className="bg-pink-500 text-white px-3 py-1 text-xs">WHOLESALE CASE</button>
              <button className="bg-pink-500 text-white px-3 py-1 text-xs">WHOLE SALE</button>
              <button className="bg-pink-500 text-white px-3 py-1 text-xs">GIFT BOX</button>
              <button className="bg-pink-500 text-white px-3 py-1 text-xs">ABOUT US</button>
              <button className="bg-pink-500 text-white px-3 py-1 text-xs">CONTACT US</button>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <h1 className="text-2xl font-bold text-pink-600">Diwali Dhamaka</h1>
                <p className="text-xs text-gray-600">Best Quality Fireworks Online @ Affordable prices</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <div className="w-6 h-6 bg-gray-800 rounded-full flex items-center justify-center text-white text-xs">0</div>
                </div>
                <span className="text-sm">NET TOTAL: ₹ 0.00</span>
                <button className="border border-gray-400 px-3 py-1 text-xs">CONTACT</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="min-w-screen mx-auto px-4 py-8">
        <h2 className="text-3xl font-semibold text-green-600 text-center mb-8">Payment Confirmation</h2>
        
        <div className="bg-white rounded-lg shadow-md p-8">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Order Type */}
            <div>
              <label className="block text-gray-700 mb-2">Order Type *</label>
              <select 
                name="orderType"
                value={formData.orderType}
                onChange={handleInputChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-green-500"
              >
                <option value="">Select Order Type</option>
                <option value="retail">Retail</option>
                {/* <option value="wholesale">Wholesale</option>
                <option value="family-pack">Family Pack</option> */}
              </select>
            </div>

            {/* Order No */}
            <div>
              <label className="block text-gray-700 mb-2">Order No</label>
              <input
                type="text"
                name="orderNo"
                value={formData.orderNo}
                onChange={handleInputChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-green-500"
                placeholder="Enter Order Number"
              />
            </div>

            {/* UTR No */}
            <div>
              <label className="block text-gray-700 mb-2">UTR No</label>
              <input
                type="text"
                name="utrNo"
                value={formData.utrNo}
                onChange={handleInputChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-green-500"
                placeholder="Enter UTR Number"
              />
            </div>

            {/* Mobile No */}
            <div>
              <label className="block text-gray-700 mb-2">Mobile No</label>
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleInputChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-green-500"
                placeholder="Enter Mobile Number"
              />
            </div>

            {/* Screenshot Upload */}
            <div>
              <label className="block text-gray-700 mb-2">Screen Shot</label>
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:border-green-500"
                />
                <button className="absolute right-2 top-2 bg-gray-200 px-4 py-1 text-sm rounded">
                  UPLOAD
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4 flex justify-end">
              <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded font-bold hover:bg-green-700 transition">SUBMIT</button>
            </div>
          </form>
        </div>
      </div>

      {/* Bank Details Section */}
      {/* <div className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
            <div className="text-center">
              <h3 className="font-semibold mb-4">Kannan</h3>
              <p className="text-sm mb-2">Karur Vysya Bank</p>
              <p className="text-sm mb-2">Ac No:126113500002396S</p>
              <p className="text-sm mb-2">IFSC:KVBL0001261</p>
              <p className="text-sm mb-4">Sivakasi Branch</p>
              
              <div className="bg-white p-4 rounded-lg">
                <div className="w-24 h-24 bg-gray-200 mx-auto mb-2 flex items-center justify-center">
                  <div className="text-black text-xs">QR Code</div>
                </div>
                <p className="text-black text-xs">Scan to pay with any UPI app</p>
              </div>
            </div>

     
            <div className="text-center">
              <h3 className="font-semibold mb-4">S.Nagaraj</h3>
              <p className="text-sm mb-2">Indian Overseas Bank</p>
              <p className="text-sm mb-2">Ac No: 170901000010663</p>
              <p className="text-sm mb-2">IFSC:IOBA0001709</p>
              <p className="text-sm mb-4">Rathinapuri Branch</p>
              
              <div className="bg-white p-4 rounded-lg">
                <h4 className="text-black text-sm font-semibold mb-2">KANNAN CRACKERS</h4>
                <div className="w-24 h-24 bg-gray-200 mx-auto mb-2 flex items-center justify-center">
                  <div className="text-black text-xs">QR Code</div>
                </div>
                <p className="text-black text-xs">Pay by UPI ID</p>
                <p className="text-black text-xs">9788114840@paytm</p>
              </div>
            </div>


            <div className="text-center">
              <h3 className="font-semibold mb-4">S.Nagaraj</h3>
              <p className="text-sm mb-2">Canara Bank</p>
              <p className="text-sm mb-2">Ac No: 0920101037460</p>
              <p className="text-sm mb-2">IFSC:CNRB0000920</p>
              <p className="text-sm mb-4">Sattur Branch</p>
              
              <div className="bg-white p-4 rounded-lg">
                <div className="w-24 h-24 bg-gray-200 mx-auto mb-2 flex items-center justify-center">
                  <div className="text-black text-xs">QR Code</div>
                </div>
                <p className="text-black text-xs">Scan to pay with any UPI app</p>
              </div>
            </div>


            <div className="text-center">
              <h3 className="font-semibold mb-4">KANNAN CRACKERS</h3>
              <p className="text-sm mb-2">Account Type: Current Account</p>
              <p className="text-sm mb-2">Ac No:521531010101010</p>
              <p className="text-sm mb-2">IFSC:TMBL0000521</p>
              <p className="text-sm mb-2">MEENAMPATTI</p>
              <p className="text-sm mb-4">TAMILNADU MERCANTILE BANK</p>
              
              <div className="bg-white p-4 rounded-lg">
                <h4 className="text-black text-sm font-semibold mb-2">KANNAN CRACKERS</h4>
                <div className="w-24 h-24 bg-gray-200 mx-auto mb-2 flex items-center justify-center">
                  <div className="text-black text-xs">QR Code</div>
                </div>
                <p className="text-black text-xs">Pay by UPI ID</p>
                <p className="text-black text-xs">9788114840@paytm</p>
              </div>
            </div>
          </div>
        </div>
      </div> */}

      {/* Footer */}
      {/* <div className="bg-gray-900 text-white py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-center gap-8 mb-4">
            <a href="#" className="text-sm hover:text-gray-300">FAQ</a>
            <a href="#" className="text-sm hover:text-gray-300">Privacy Policy</a>
            <a href="#" className="text-sm hover:text-gray-300">Terms And Condition</a>
          </div>
          <div className="text-center text-sm">
            <p>2025 — Kannancrackers — Developed By Smartposse Technologies</p>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default PaymentConfirmation;