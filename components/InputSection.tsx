import React, { useState } from 'react';

interface InputSectionProps {
  onSubmit: (id: string, prompt: string) => void;
}

const InputSection: React.FC<InputSectionProps> = ({ onSubmit }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (prompt.trim()) {
      const newId = crypto.randomUUID(); 
      onSubmit(newId, prompt);
    }
  };

  return (
    <div className="flex flex-col">
      <h2 className="text-xl font-semibold text-slate-300 mb-4">Create a new Job</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter your job description here..."
          className="w-full h-32 p-3 bg-slate-700 border-2 border-slate-600 rounded-lg text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
        />
        <button
          type="submit"
          disabled={!prompt.trim()}
          className="w-full mt-4 px-4 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-200"
        >
          Submit Job
        </button>
      </form>
    </div>
  );
};

export default InputSection;
