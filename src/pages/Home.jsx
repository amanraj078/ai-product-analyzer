import React, { useState } from "react";
import Header from "../components/Header";
import InputForm from "../components/InputForm";
import ResultCard from "../components/ResultCard";
import { analyzePRD } from "../services/gemini";
import { motion } from "motion/react";
import { saveAnalysis } from "../services/firebase";
import { toast } from "react-hot-toast";

const Home = () => {
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleFormSubmit = async (data) => {
        setLoading(true);
        const aiResults = await analyzePRD(data.prdText, data.category);
        setResults(aiResults);

        if (!aiResults.error) {
            try {
                await saveAnalysis({
                    prdText: data.prdText,
                    category: data.category,
                    results: aiResults,
                });
                toast.success("Analysis saved successfully!");
            } catch (error) {
                toast.error("Failed to save analysis.");
            }
        } else {
            toast.error("AI analysis failed. Please try again.");
        }

        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <Header />
            <InputForm onSubmit={handleFormSubmit} />
            {loading && (
                <motion.div
                    className="max-w-3xl mx-auto mt-6 p-6 bg-white rounded-xl shadow-md text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <p className="text-lg font-semibold text-gray-700">
                        Analyzing PRD...
                    </p>
                </motion.div>
            )}

            {results && !results.error && <ResultCard results={results} />}
            {results?.error && (
                <div className="max-w-3xl mx-auto mt-6 p-4 bg-red-100 text-red-700 rounded-xl shadow-md">
                    Error: {results.error}
                </div>
            )}
        </div>
    );
};

export default Home;
