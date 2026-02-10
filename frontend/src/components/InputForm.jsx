import React, { useState, useEffect } from 'react';
import { Send, Loader2 } from 'lucide-react';

const InputForm = ({ operation, onSubmit, isLoading }) => {
    const [inputValue, setInputValue] = useState('');

    useEffect(() => {
        setInputValue('');
    }, [operation]);

    const handleSubmit = (e) => {
        e.preventDefault();

        let processedData;

        // Basic processing based on type
        if (operation === 'fibonacci') {
            const num = parseInt(inputValue);
            if (isNaN(num)) return alert("Please enter a valid number");
            processedData = { fibonacci: num };
        } else if (['prime', 'lcm', 'hcf'].includes(operation)) {
            try {
                // Expecting comma separated numbers
                const nums = inputValue.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
                if (nums.length === 0) return alert("Please enter valid comma-separated numbers");
                processedData = { [operation]: nums };
            } catch (err) {
                return alert("Invalid array format. Use comma separated numbers (e.g., 1, 2, 3)");
            }
        } else if (operation === 'AI') {
            if (!inputValue.trim()) return alert("Please enter a question");
            processedData = { AI: inputValue };
        }

        onSubmit(processedData);
    };

    const getPlaceholder = () => {
        switch (operation) {
            case 'fibonacci': return "Enter a number (e.g., 7)";
            case 'prime':
            case 'lcm':
            case 'hcf': return "Enter numbers separated by comma (e.g., 10, 15, 20)";
            case 'AI': return "Ask a question...";
            default: return "Select an operation first";
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mb-8 relative">
            <label className="block text-gray-300 text-sm font-semibold mb-3 tracking-wide uppercase">Input</label>
            <div className="relative group">
                <input
                    type={operation === 'fibonacci' ? 'number' : 'text'}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={getPlaceholder()}
                    disabled={!operation || isLoading}
                    className={`
                        w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-white 
                        placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50
                        transition-all duration-300 glass-input
                        ${(!operation) ? 'opacity-50 cursor-not-allowed' : ''}
                    `}
                />
                <button
                    type="submit"
                    disabled={!operation || isLoading}
                    className={`
                        absolute right-2 top-2 bottom-2 aspect-square flex items-center justify-center rounded-lg
                        bg-gradient-to-br from-primary to-secondary text-white shadow-lg
                        hover:shadow-primary/50 transition-all duration-300
                        disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none
                    `}
                >
                    {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                </button>
            </div>

            {!operation && (
                <p className="mt-2 text-sm text-gray-500">Please select an operation above to start.</p>
            )}
        </form>
    );
};

export default InputForm;
