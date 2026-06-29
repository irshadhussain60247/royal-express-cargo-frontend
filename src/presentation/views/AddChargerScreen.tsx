import React, { useState } from 'react';
import { ChevronLeft, Camera, Lock, Hash } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AddChargerScreen: React.FC = () => {
    const navigate = useNavigate();
    const [serialNumber, setSerialNumber] = useState('UK0000001-AA');
    const [accessPin, setAccessPin] = useState('1234');
    const [selectedLocation, setSelectedLocation] = useState<'Home' | 'Work' | 'Other'>('Work');

    return (
        <div className="min-h-screen bg-black text-white p-6 pb-12 flex flex-col font-['Inter'] antialiased">
            {/* Header */}
            <div className="flex items-center gap-6 mb-12">
                <button
                    onClick={() => navigate(-1)}
                    className="w-12 h-12 bg-[#E6AF2E] text-white rounded-full flex items-center justify-center shadow-sm transition-transform active:scale-90"
                >
                    <ChevronLeft size={24} strokeWidth={3} />
                </button>
                <h1 className="text-2xl font-black tracking-tight">Add Charger</h1>
            </div>

            <div className="max-w-md mx-auto w-full flex-1 flex flex-col">
                {/* Description */}
                <p className="text-gray-300 text-sm font-medium leading-relaxed mb-10 text-center px-4">
                    Please enter the Charger Serial Number and the Charger Access Pin which can be located on the sticker inside your charger or in the documentation received
                </p>

                {/* Input Fields */}
                <div className="space-y-4 mb-10">
                    <div className="bg-[#0D1B1E] border border-gray-800 rounded-2xl p-4 flex items-center gap-4 transition-all focus-within:ring-2 focus-within:ring-[#E6AF2E]/30">
                        <div className="w-10 h-10 flex items-center justify-center text-[#E6AF2E]">
                            <Hash size={24} />
                        </div>
                        <div className="flex-1">
                            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Serial Number</label>
                            <input
                                type="text"
                                value={serialNumber}
                                onChange={(e) => setSerialNumber(e.target.value)}
                                className="bg-transparent border-none text-white font-bold text-sm w-full focus:outline-none p-0"
                                placeholder="Enter Serial Number"
                            />
                        </div>
                        <button className="text-gray-400 hover:text-white transition-colors">
                            <Camera size={20} />
                        </button>
                    </div>

                    <div className="bg-[#0D1B1E] border border-gray-800 rounded-2xl p-4 flex items-center gap-4 transition-all focus-within:ring-2 focus-within:ring-[#E6AF2E]/30">
                        <div className="w-10 h-10 flex items-center justify-center text-[#E6AF2E]">
                            <Lock size={22} />
                        </div>
                        <div className="flex-1">
                            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Access Pin</label>
                            <input
                                type="password"
                                value={accessPin}
                                onChange={(e) => setAccessPin(e.target.value)}
                                className="bg-transparent border-none text-white font-bold text-sm w-full focus:outline-none p-0"
                                placeholder="Enter PIN"
                            />
                        </div>
                    </div>
                </div>

                {/* Location Selection */}
                <div className="mb-12">
                    <h3 className="text-lg font-black mb-6 tracking-tight">Select Location</h3>
                    <div className="flex gap-4">
                        {(['Home', 'Work', 'Other'] as const).map((loc) => (
                            <button
                                key={loc}
                                onClick={() => setSelectedLocation(loc)}
                                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all border-2 ${selectedLocation === loc
                                    ? 'border-[#E6AF2E] text-white bg-black'
                                    : 'border-transparent text-gray-500 bg-[#1A1A1A]'
                                    }`}
                            >
                                {loc}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Continue Button */}
                <div className="mt-auto">
                    <button className="w-full py-5 bg-[#E6AF2E] text-white rounded-[20px] font-black text-lg shadow-sm hover:brightness-110 active:scale-[0.98] transition-all">
                        Continue
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddChargerScreen;
