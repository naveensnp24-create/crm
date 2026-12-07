import axios from "axios";
import { useState, useEffect } from "react";

function Users() {

    const api = "https://jsonplaceholder.typicode.com/users";

    const [user, setUser] = useState([]);

    const fetchData = async () => {
        const res = await axios.get(api);
        setUser(res.data);
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">
                        User Directory
                    </h1>
                    <p className="text-gray-600">
                        Browse all registered users
                    </p>
                </div>

                {/* User Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {user.map((item) => (
                        <div 
                            key={item.id} 
                            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-200 hover:border-blue-400"
                        >
                            {/* User Avatar */}
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xl font-bold shadow-md">
                                    {item.name.charAt(0)}
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-gray-800">{item.name}</h2>
                                    <p className="text-sm text-blue-600 font-medium">@{item.username}</p>
                                </div>
                            </div>

                            {/* Divider */}
                            <div className="border-t border-gray-200 my-4"></div>

                            {/* User Details */}
                            <div className="space-y-2.5">
                                <div className="flex items-start gap-2">
                                    <span className="text-blue-500 font-bold text-sm">🆔</span>
                                    <div className="flex-1">
                                        <p className="text-xs text-gray-500 uppercase tracking-wide">User ID</p>
                                        <p className="text-sm font-semibold text-gray-700">#{item.id}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-2">
                                    <span className="text-blue-500 font-bold text-sm">📧</span>
                                    <div className="flex-1">
                                        <p className="text-xs text-gray-500 uppercase tracking-wide">Email</p>
                                        <p className="text-sm font-medium text-gray-700 break-all">{item.email}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-2">
                                    <span className="text-blue-500 font-bold text-sm">📱</span>
                                    <div className="flex-1">
                                        <p className="text-xs text-gray-500 uppercase tracking-wide">Phone</p>
                                        <p className="text-sm font-medium text-gray-700">{item.phone}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-2">
                                    <span className="text-blue-500 font-bold text-sm">🌐</span>
                                    <div className="flex-1">
                                        <p className="text-xs text-gray-500 uppercase tracking-wide">Website</p>
                                        <a 
                                            href={`https://${item.website}`} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline"
                                        >
                                            {item.website}
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Action Button */}
                            <button className="w-full mt-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-md">
                                View Profile
                            </button>
                        </div>
                    ))}
                </div>

                {/* Loading State */}
                {user.length === 0 && (
                    <div className="text-center py-20">
                        <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
                        <p className="text-gray-600 text-lg mt-4">Loading users...</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Users;
