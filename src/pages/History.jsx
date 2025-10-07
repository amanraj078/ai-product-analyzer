import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { fetchAnalyses } from "../services/firebase";
import ResultCard from "../components/ResultCard";

const History = () => {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        const loadHistory = async () => {
            const data = await fetchAnalyses();
            setHistory(data);
        };
        loadHistory();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100">
            <Header />
            <div className="max-w-4xl mx-auto mt-6 space-y-6">
                {history.length === 0 ? (
                    <p className="text-center text-gray-500">
                        No analyses yet.
                    </p>
                ) : (
                    history.map((item) => (
                        <ResultCard key={item.id} results={item.results} />
                    ))
                )}
            </div>
        </div>
    );
};

export default History;
