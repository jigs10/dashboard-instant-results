import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { JobStatus } from '../types';
import InputSection from './InputSection';
import ResultSection from './ResultSection';

const DashboardContent: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [status, setStatus] = useState<JobStatus | null>(null);

  useEffect(() => {
    if (!id) {
      setStatus(null);
      return;
    }

    setStatus(JobStatus.Queued);

    const processingTimer = setTimeout(() => {
      setStatus(JobStatus.Processing);
    }, 3000);

    const completedTimer = setTimeout(() => {
      setStatus(JobStatus.Completed);
    }, 6000);

    return () => {
      clearTimeout(processingTimer);
      clearTimeout(completedTimer);
    };
  }, [id]);

  const handleSubmit = (newId: string, prompt: string) => {
    console.log("Submitted prompt:", prompt);
    navigate(`/dashboard/p/${newId}`);
  };

  const handleBack = () => {
    navigate('/dashboard');
  };

  return (
    <main className="bg-slate-900 min-h-screen flex flex-col items-center justify-center p-4 font-sans text-slate-100">
      <div className="w-full max-w-2xl bg-slate-800 rounded-xl shadow-2xl p-8 transition-all duration-300">
        <h1 className="text-3xl font-bold text-center text-indigo-400 mb-6">
          Instant Results 
        </h1>
        {id && status ? (
          <ResultSection Id={id} status={status} onBack={handleBack} />
        ) : (
          <InputSection onSubmit={handleSubmit} />
        )}
      </div>
      <footer className="text-center mt-8 text-slate-500 text-sm">
        <p>Job simulation with instant UI feedback (conditional rendering).</p>
      </footer>
    </main>
  );
};

export default DashboardContent;
