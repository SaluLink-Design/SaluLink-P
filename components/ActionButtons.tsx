import React from 'react';
import { Plus, Eye } from 'lucide-react';

interface ActionButtonsProps {
  onNewCase: () => void;
  onViewCases: () => void;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  onNewCase,
  onViewCases
}) => {
  return (
    <div className="flex flex-col space-y-4">
      {/* New Case Button */}
      <button
        onClick={onNewCase}
        className="flex items-center justify-center space-x-2 bg-primary-700 text-white px-6 py-3 rounded-xl hover:bg-primary-600 transition-colors font-medium"
      >
        <Plus size={20} />
        <span>New Case</span>
      </button>

      {/* View Cases Button */}
      <button
        onClick={onViewCases}
        className="flex items-center justify-center space-x-2 bg-primary-700 text-white px-6 py-3 rounded-xl hover:bg-primary-600 transition-colors font-medium"
      >
        <Eye size={20} />
        <span>View Cases</span>
      </button>
    </div>
  );
};
