import React from 'react';
import { Team } from '../types';
import { Award, Trophy, Edit2 } from 'lucide-react';

interface TeamCardProps {
  team: Team;
  isEditMode?: boolean;
  onEdit?: () => void;
}

export const TeamCard: React.FC<TeamCardProps> = ({ team, isEditMode, onEdit }) => {
  return (
    <div className={`group relative bg-efid-card border rounded-2xl p-6 overflow-hidden transition-all duration-500 
        ${isEditMode ? 'border-dashed border-green-500/50 hover:bg-green-900/10' : 'border-white/5 hover:border-white/20'}`}>
      
      {/* Background Gradient Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {isEditMode && (
          <button 
            onClick={onEdit}
            className="absolute top-2 left-2 z-20 w-8 h-8 bg-green-500 text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
            title="تعديل الفريق"
          >
              <Edit2 size={14} />
          </button>
      )}

      {/* Team Header */}
      <div className="relative z-10 flex items-center justify-between mb-8">
        <div>
           <h3 className="text-lg font-bold text-white mb-1">{team.name}</h3>
           <p className="text-xs text-gray-400">القائد: {team.leaderName}</p>
        </div>
        <div className="bg-white/10 p-2 rounded-full">
          <Trophy size={18} className="text-yellow-500" />
        </div>
      </div>

      {/* Top Performer - The "White Card" */}
      <div className="relative z-10 bg-white rounded-xl p-4 shadow-lg transform transition-transform duration-300 group-hover:-translate-y-1">
        <div className="absolute -top-3 right-4 bg-black text-white text-[10px] font-bold px-2 py-1 rounded-full border border-white/20">
          الأعلى مبيعاً
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <img 
              src={team.topPerformer.image} 
              alt={team.topPerformer.name} 
              className="w-14 h-14 rounded-full object-cover border-2 border-gray-200"
            />
            <div className="absolute -bottom-1 -right-1 bg-yellow-400 border-2 border-white rounded-full p-0.5">
               <Award size={10} className="text-black" />
            </div>
          </div>
          
          <div>
            <h4 className="text-black font-bold text-base">{team.topPerformer.name}</h4>
            <p className="text-gray-600 text-xs font-medium mt-1">
              حجم مبيعات: <span className="text-black font-bold">{team.topPerformer.salesVolume} مليون</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};