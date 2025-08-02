'use client';

import { useEffect, useState } from "react";

interface IShop {
    _id: string;
    name: string;
    city: string;
    status: 'pending' | 'approved' | 'blocked';
    owner: {
        name: string;
        email: string;
    };
}

export default function AdminPage() {
    const [shops, setShops] = useState<IShop[]>([]);

    const fetchShops = async () => {
        const res = await fetch('/api/admin/shops');
        if (res.ok) {
            const data = await res.json();
            setShops(data);
        }
    };

    useEffect(() => {
        fetchShops();
    }, []);

    const handleUpdateStatus = async (id: string, status: 'approved' | 'blocked') => {
        const res = await fetch(`/api/admin/shops/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status }),
        });

        if (res.ok) {
            fetchShops(); // Refresh the list after updating
        }
    };

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <h1 className="text-3xl font-bold mb-6 text-white">Admin Panel - Manage Shops</h1>
            <div className="bg-gray-800 p-1 rounded-lg shadow-md overflow-x-auto">
                <table className="w-full min-w-max text-left">
                    <thead>
                        <tr className="border-b border-gray-700">
                            <th className="p-4 text-sm font-semibold text-gray-400">Shop Name</th>
                            <th className="p-4 text-sm font-semibold text-gray-400">Owner</th>
                            <th className="p-4 text-sm font-semibold text-gray-400">Status</th>
                            <th className="p-4 text-sm font-semibold text-gray-400">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {shops.map(shop => (
                            <tr key={shop._id} className="border-b border-gray-700">
                                <td className="p-4 text-gray-200">{shop.name}</td>
                                <td className="p-4 text-gray-200">
                                    <div>{shop.owner.name}</div>
                                    <div className="text-xs text-gray-400">{shop.owner.email}</div>
                                </td>
                                <td className="p-4 font-semibold">
                                    <span className={`px-2 py-1 text-xs rounded-full ${
                                        shop.status === 'approved' ? 'bg-green-200 text-green-900' :
                                        shop.status === 'pending' ? 'bg-yellow-200 text-yellow-900' :
                                        'bg-red-200 text-red-900'
                                    }`}>
                                        {shop.status}
                                    </span>
                                </td>
                                <td className="p-4">
                                    {shop.status === 'pending' && (
                                        <button onClick={() => handleUpdateStatus(shop._id, 'approved')} className="bg-green-500 text-white text-xs py-1 px-3 rounded-md mr-2 hover:bg-green-600">Approve</button>
                                    )}
                                    {shop.status !== 'blocked' && (
                                        <button onClick={() => handleUpdateStatus(shop._id, 'blocked')} className="bg-red-500 text-white text-xs py-1 px-3 rounded-md hover:bg-red-600">Block</button>
                                    )}
                                    {shop.status === 'blocked' && (
                                        <button onClick={() => handleUpdateStatus(shop._id, 'approved')} className="bg-blue-500 text-white text-xs py-1 px-3 rounded-md hover:bg-blue-600">Unblock</button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}