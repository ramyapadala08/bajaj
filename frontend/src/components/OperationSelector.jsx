import React from 'react';
import { motion } from 'framer-motion';

const operations = [
    { value: 'fibonacci', label: 'Fibonacci' },
    { value: 'prime', label: 'Prime Check' },
    { value: 'lcm', label: 'LCM' },
    { value: 'hcf', label: 'HCF' },
    { value: 'AI', label: 'AI Question' }
];

const OperationSelector = ({ selected, onSelect }) => {
    return (
        <div className="mb-8">
            <label className="block text-gray-300 text-sm font-semibold mb-3 tracking-wide uppercase">Select Operation</label>
            <div className="flex flex-wrap gap-3">
                {operations.map(op => (
                    <button
                        key={op.value}
                        onClick={() => onSelect(op.value)}
                        className={`
                            px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border
                            ${selected === op.value
                                ? 'bg-primary border-primary text-white shadow-[0_0_15px_rgba(139,92,246,0.5)] scale-105'
                                : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:border-white/30 hover:text-white'
                            }
                        `}
                    >
                        {op.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default OperationSelector;
