import React from "react";
import { motion } from "motion/react";

const ResultCard = ({ results }) => {
    const { prioritization_score, risks, market_fit, next_step } = results;

    return (
        <motion.div
            className="max-w-3xl mx-auto mt-6 p-6 bg-white rounded-xl shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
        >
            <h2 className="text-2xl font-bold mb-4 text-blue-600">
                AI Analysis Results
            </h2>

            {/* Score */}
            <div className="mb-4">
                <h3 className="font-semibold mb-1">Prioritization Score</h3>
                <div className="w-full bg-gray-200 h-4 rounded-full">
                    <motion.div
                        className="bg-green-500 h-4 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${prioritization_score}%` }}
                        transition={{ duration: 1 }}
                    />
                </div>
                <p className="mt-1">{prioritization_score}%</p>
            </div>

            {/* Market Fit */}
            <div className="mb-4">
                <h3 className="font-semibold mb-1">Market Fit</h3>
                <p>{market_fit}</p>
            </div>

            {/* Risks */}
            <div className="mb-4">
                <h3 className="font-semibold mb-1">Risks</h3>
                <ul className="list-disc list-inside">
                    {risks?.map((risk, idx) => (
                        <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 * idx }}
                        >
                            {risk}
                        </motion.li>
                    ))}
                </ul>
            </div>

            {/* Next Step */}
            <div>
                <h3 className="font-semibold mb-1">Next Step</h3>
                <p>{next_step}</p>
            </div>
        </motion.div>
    );
};

export default ResultCard;
