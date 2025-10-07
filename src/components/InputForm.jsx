import React, { useState } from "react";

const InputForm = ({ onSubmit }) => {
    const [prdText, setPrdText] = useState("");
    const [category, setCategory] = useState("General");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!prdText.trim()) return;
        onSubmit({ prdText, category });
        setPrdText(""); // optional: clear textarea after submit
    };

    return (
        <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-md">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block font-semibold mb-1">
                        PRD / Idea:
                    </label>
                    <textarea
                        className="w-full p-3 border border-gray-300 rounded-lg resize-none"
                        rows={6}
                        value={prdText}
                        onChange={(e) => setPrdText(e.target.value)}
                        placeholder="Paste your product requirement or idea here..."
                    />
                </div>

                <div>
                    <label className="block font-semibold mb-1">
                        Category:
                    </label>
                    <select
                        className="w-full p-3 border border-gray-300 rounded-lg"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option>General</option>
                        <option>Startup</option>
                        <option>Product Feature</option>
                        <option>Improvement</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                    Analyze
                </button>
            </form>
        </div>
    );
};

export default InputForm;
