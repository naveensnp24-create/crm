import { useState } from "react";

function Increment(){
    const [value, setValue] = useState(0);
    
    const handleIncrement = () => {
        setValue(value + 1)
    }
    
    const handleDecrement = () => {
        setValue(value - 1)
    }
    
    const handleReset = () => {
        setValue(0)
    }
    
    return(
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full border border-blue-100">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">Counter App</h1>
                    <p className="text-gray-500">Track your count with ease</p>
                </div>

                {/* Counter Display */}
                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-8 mb-8 shadow-lg">
                    <div className="text-center">
                        <p className="text-blue-100 text-sm font-semibold uppercase tracking-wider mb-2">Current Value</p>
                        <h2 className="text-7xl font-bold text-white drop-shadow-lg">{value}</h2>
                    </div>
                </div>

                {/* Buttons */}
                <div className="space-y-3">
                    <button 
                        onClick={handleIncrement}
                        className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2"
                    >
                        <span className="text-2xl">➕</span>
                        <span>Increment</span>
                    </button>
                    
                    <button 
                        onClick={handleDecrement}
                        className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2"
                    >
                        <span className="text-2xl">➖</span>
                        <span>Decrement</span>
                    </button>
                    
                    <button 
                        onClick={handleReset}
                        className="w-full py-4 bg-gray-600 hover:bg-gray-700 text-white font-bold rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2"
                    >
                        <span className="text-2xl">🔄</span>
                        <span>Reset</span>
                    </button>
                </div>

                {/* Info */}
                <div className="mt-8 text-center">
                    <p className="text-sm text-gray-500">
                        {value > 0 && <span className="text-green-600 font-semibold">Positive: {value}</span>}
                        {value < 0 && <span className="text-red-600 font-semibold">Negative: {value}</span>}
                        {value === 0 && <span className="text-gray-600 font-semibold">At Zero</span>}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Increment
