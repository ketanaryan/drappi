'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function VendorRegistrationPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    shopName: '',
    shopAddress: '',
    shopCity: '',
    shopCategory: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsSubmitting(true);

    const res = await fetch('/api/register/vendor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (res.ok) {
      setSuccess(data.message);
      setTimeout(() => router.push('/login'), 3000);
    } else {
      setError(data.error || 'Something went wrong');
    }
    setIsSubmitting(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 py-12 px-4">
      <form onSubmit={handleSubmit} className="p-8 bg-white rounded-xl shadow-lg w-full max-w-xl space-y-6">
        <h2 className="text-3xl font-bold text-center text-gray-900">Become a Vendor</h2>
        {error && <p className="text-sm text-center text-red-600 font-semibold">{error}</p>}
        {success && <p className="text-sm text-center text-green-600 font-semibold">{success}</p>}
        
        <div>
          <h3 className="font-semibold text-lg mb-3 text-gray-800 border-b pb-2">Personal Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                  <label className="text-sm font-medium text-gray-700">Your Name</label>
                  <input name="name" placeholder="John Doe" onChange={handleChange} required className="mt-1 w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                  <label className="text-sm font-medium text-gray-700">Your Email</label>
                  <input name="email" type="email" placeholder="you@example.com" onChange={handleChange} required className="mt-1 w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500" />
              </div>
              <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-gray-700">Password</label>
                  <input name="password" type="password" placeholder="••••••••" onChange={handleChange} required className="mt-1 w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500" />
              </div>
          </div>
        </div>
        
        <div>
          <h3 className="font-semibold text-lg mb-3 text-gray-800 border-b pb-2">Shop Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                  <label className="text-sm font-medium text-gray-700">Shop Name</label>
                  <input name="shopName" placeholder="My Awesome Store" onChange={handleChange} required className="mt-1 w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                  <label className="text-sm font-medium text-gray-700">Shop Address</label>
                  <input name="shopAddress" placeholder="123 Main St" onChange={handleChange} required className="mt-1 w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                  <label className="text-sm font-medium text-gray-700">City</label>
                  <input name="shopCity" placeholder="Faridpur" onChange={handleChange} required className="mt-1 w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                  <label className="text-sm font-medium text-gray-700">Category</label>
                  <input name="shopCategory" placeholder="e.g., Clothes, Groceries" onChange={handleChange} required className="mt-1 w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500" />
              </div>
          </div>
        </div>

        <button 
          type="submit" 
          className="w-full py-3 text-white font-bold bg-green-600 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Registering...' : 'Register My Shop'}
        </button>
      </form>
    </div>
  );
}