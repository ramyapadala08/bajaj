import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import OperationSelector from './components/OperationSelector';
import InputForm from './components/InputForm';
import ResultDisplay from './components/ResultDisplay';
import api from './api/api';

function App() {
  const [selectedOperation, setSelectedOperation] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleOperationSelect = (operation) => {
    setSelectedOperation(operation);
    setResult(null);
    setError(null);
  };

  const handleSubmit = async (data) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await api.post('/bfhl', data);
      setResult(response.data);
    } catch (err) {
      const errorMessage = err.response?.data?.data || err.message || "An unexpected error occurred";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-6 flex flex-col justify-center sm:py-12 relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/30 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-secondary/20 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute -bottom-[10%] left-[20%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative py-3 sm:max-w-xl sm:mx-auto w-full px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative px-4 py-10 bg-black/40 backdrop-blur-xl shadow-2xl sm:rounded-3xl sm:p-20 border border-white/10"
        >
          <div className="max-w-md mx-auto">
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-3xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-secondary"
            >
              BFHL API Frontend
            </motion.h1>

            <OperationSelector
              selected={selectedOperation}
              onSelect={handleOperationSelect}
            />

            <AnimatePresence mode="wait">
              {selectedOperation && (
                <motion.div
                  key="input"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <InputForm
                    operation={selectedOperation}
                    onSubmit={handleSubmit}
                    isLoading={isLoading}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <ResultDisplay result={result} error={error} />

          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default App;
