import { Navigate, useNavigate } from "react-router-dom"

function Home(){
    const navigate = useNavigate();

    return(
        <nav className="bg-white shadow-md border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex items-center justify-between h-16">
                    {/* Logo/Brand */}
                    <div className="flex items-center">
                        <h1 className="text-blue-600 text-2xl font-bold">
                            React App
                        </h1>
                    </div>

                    {/* Navigation Links */}
                    <div className="flex gap-3">
                        <button 
                            onClick={() => navigate("/")}
                            className="px-5 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 font-medium rounded-lg transition-all duration-200"
                        >
                            📋 Table
                        </button>
                        <button 
                            onClick={() => navigate("/increment")}
                            className="px-5 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 font-medium rounded-lg transition-all duration-200"
                        >
                            ➕ Counter
                        </button>
                        <button 
                            onClick={() => navigate("/Users")}
                            className="px-5 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 font-medium rounded-lg transition-all duration-200"
                        >
                            👥 Users
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Home
