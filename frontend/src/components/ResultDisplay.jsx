import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Mail, FileText } from 'lucide-react';

const ResultDisplay = ({ result, error }) => {
    if (error) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-500/10 border border-red-500/20 text-red-200 px-6 py-4 rounded-xl flex items-center gap-3"
                role="alert"
            >
                <XCircle className="w-6 h-6 text-red-400" />
                <div>
                    <strong className="font-bold block">Error Encountered</strong>
                    <span className="block text-sm opacity-80">{error}</span>
                </div>
            </motion.div>
        );
    }

    if (!result) return null;

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-6"
        >
            <motion.div variants={item} className="glass-card p-6 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <CheckCircle className="w-24 h-24" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-white flex items-center gap-2">
                    <CheckCircle className={`w-6 h-6 ${result.is_success ? "text-green-400" : "text-red-400"}`} />
                    Computation Result
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                    <div>
                        <span className="text-gray-400 text-sm uppercase tracking-wider font-semibold">Status</span>
                        <div className={`text-lg font-medium mt-1 ${result.is_success ? "text-green-400" : "text-red-400"}`}>
                            {result.is_success ? "Success" : "Failed"}
                        </div>
                    </div>

                    <div>
                        <span className="text-gray-400 text-sm uppercase tracking-wider font-semibold flex items-center gap-2">
                            <Mail className="w-4 h-4" /> Official Email
                        </span>
                        <div className="text-white/90 text-lg font-medium mt-1">{result.official_email}</div>
                    </div>
                </div>
            </motion.div>

            <motion.div variants={item} className="glass-card p-6">
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-secondary" />
                    Response Data
                </h4>
                <div className="bg-black/30 rounded-lg p-4 font-mono text-sm text-gray-300 overflow-x-auto border border-white/5">
                    <pre className="whitespace-pre-wrap">
                        {JSON.stringify(result.data, null, 2)}
                    </pre>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default ResultDisplay;
