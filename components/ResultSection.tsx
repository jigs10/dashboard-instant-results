
import React from 'react';
import { JobStatus } from '../types';

interface ResultSectionProps {
  Id: string;
  status: JobStatus;
  onBack: () => void;
}

const statusInfo: Record<JobStatus, { text: string; icon: React.ReactNode }> = {
  [JobStatus.Queued]: {
    text: 'Job is queued...',
    icon: <div className="text-4xl">⏳</div>,
  },
  [JobStatus.Processing]: {
    text: 'Processing...',
    icon: (
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 border-4 border-slate-600 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    ),
  },
  [JobStatus.Completed]: {
    text: 'Job Completed',
    icon: <div className="text-4xl">✅</div>,
  },
};

const ResultSection: React.FC<ResultSectionProps> = ({ Id, status, onBack }) => {
  const { text, icon } = statusInfo[status];

  return (
    <div className="flex flex-col items-center justify-center text-center h-64">
      <div className="mb-4">{icon}</div>
      <p className="text-xl font-semibold text-slate-200 mb-4">{text}</p>
      {status === JobStatus.Completed && (
        <div className="bg-slate-700 text-indigo-300 text-sm font-mono p-3 rounded-lg mb-6">
          <p>ID: {Id}</p>
        </div>
      )}
      <button
        onClick={onBack}
        className="mt-4 px-6 py-2 bg-slate-600 text-white font-semibold rounded-lg hover:bg-slate-700 transition-colors duration-200"
      >
        Back to Dashboard
      </button>
    </div>
  );
};

export default ResultSection;
