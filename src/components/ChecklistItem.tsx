import React from 'react';
import { InspectionItemData, InspectionStatus } from '../types';
import { Camera, AlertCircle, Check, Ban } from 'lucide-react';

interface ChecklistItemProps {
  item: InspectionItemData;
  onChange: (updatedItem: InspectionItemData) => void;
}

export const ChecklistItem: React.FC<ChecklistItemProps> = ({ item, onChange }) => {
  
  const handleStatusChange = (status: InspectionStatus) => {
    onChange({ ...item, status });
  };

  const handleCommentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange({ ...item, comments: e.target.value });
  };

  const togglePhoto = () => {
    // Simulate photo toggle
    onChange({ ...item, hasPhoto: !item.hasPhoto });
  };

  return (
    <div className="border-b border-slate-100 last:border-0 py-4 break-inside-avoid">
      <div className="flex flex-col md:flex-row md:items-start gap-4">
        
        {/* Label */}
        <div className="flex-1">
          <p className="font-medium text-slate-900 mb-2 text-base leading-relaxed">{item.label}</p>
          
          {/* Comments - Always visible if there is text, or if failed/NA to encourage explanation */}
          {(item.status === 'Fail' || item.status === 'NA' || item.comments.length > 0) && (
            <textarea
              placeholder="Engineer's Findings / Comments..."
              value={item.comments}
              onChange={handleCommentChange}
              className="w-full mt-2 p-3 text-sm border border-slate-300 rounded-lg bg-slate-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-inner"
              rows={2}
            />
          )}
        </div>

        {/* Controls */}
        <div className="flex flex-col gap-2 min-w-[220px]">
          
          {/* Status Buttons - Increased height (py-3) for easier touch */}
          <div className="flex bg-slate-100 rounded-lg p-1.5 gap-1">
            <button
              onClick={() => handleStatusChange('Pass')}
              className={`flex-1 py-3 px-2 rounded-md text-sm font-bold flex justify-center items-center gap-1 transition-all active:scale-95 ${
                item.status === 'Pass' 
                  ? 'bg-green-500 text-white shadow-md' 
                  : 'text-slate-500 hover:bg-slate-200'
              }`}
            >
              <Check size={18} />
              <span className="hidden sm:inline">Pass</span>
            </button>
            
            <button
              onClick={() => handleStatusChange('Fail')}
              className={`flex-1 py-3 px-2 rounded-md text-sm font-bold flex justify-center items-center gap-1 transition-all active:scale-95 ${
                item.status === 'Fail' 
                  ? 'bg-red-500 text-white shadow-md' 
                  : 'text-slate-500 hover:bg-slate-200'
              }`}
            >
              <AlertCircle size={18} />
              <span className="hidden sm:inline">Fail</span>
            </button>

            <button
              onClick={() => handleStatusChange('NA')}
              className={`flex-1 py-3 px-2 rounded-md text-sm font-bold flex justify-center items-center gap-1 transition-all active:scale-95 ${
                item.status === 'NA' 
                  ? 'bg-slate-500 text-white shadow-md' 
                  : 'text-slate-500 hover:bg-slate-200'
              }`}
            >
              <Ban size={18} />
              <span className="hidden sm:inline">N/A</span>
            </button>
          </div>

          {/* Fail Action: Add Photo */}
          {item.status === 'Fail' && (
            <div className="mt-2 animate-in fade-in slide-in-from-top-1">
               <button 
                 type="button"
                 onClick={togglePhoto}
                 className={`w-full flex items-center justify-center gap-2 py-3 rounded-md text-sm font-medium border transition-colors active:bg-slate-100 ${
                   item.hasPhoto 
                    ? 'bg-blue-50 border-blue-200 text-blue-700' 
                    : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'
                 }`}
               >
                 <Camera size={18} />
                 {item.hasPhoto ? 'Photo Attached' : 'Add Fail Photo'}
               </button>
               {item.hasPhoto && <p className="text-xs text-center text-slate-400 mt-1">1 photo selected</p>}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};