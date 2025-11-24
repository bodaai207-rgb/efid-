import React, { useState } from 'react';
import { TeamCard } from './TeamCard';
import { MarketingFeed } from './MarketingFeed';
import { Star, FileText, Send, MessageCircle, Edit2, Plus, Trash2, Settings, RotateCcw } from 'lucide-react';
import { askAssistant } from '../services/geminiService';
import { useData } from '../contexts/DataContext';
import { Modal } from './ui/Modal';
import { Team, MarketingItem, ResourceItem } from '../types';

export const Dashboard: React.FC = () => {
  const { 
    teams, marketingFeeds, resources, poll, 
    updateTeam, addMarketingItem, deleteMarketingItem, addResource, deleteResource, updatePoll, resetData 
  } = useData();

  // Local State
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedPollOption, setSelectedPollOption] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('');
  
  // Chat State
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: 'user'|'ai', text: string}[]>([]);
  const [isChatting, setIsChatting] = useState(false);

  // Modal State
  const [modalType, setModalType] = useState<'TEAM' | 'MARKETING' | 'RESOURCE' | null>(null);
  const [editingItem, setEditingItem] = useState<any>(null);

  // Form State (Temporary holders)
  const [formData, setFormData] = useState<any>({});

  // --- Handlers ---

  const openEditTeam = (team: Team) => {
    setEditingItem(team);
    setFormData({
        leaderName: team.leaderName,
        topName: team.topPerformer.name,
        salesVolume: team.topPerformer.salesVolume,
        topImage: team.topPerformer.image
    });
    setModalType('TEAM');
  };

  const openAddMarketing = () => {
    setFormData({ title: '', description: '', type: 'IMAGE', thumbnailUrl: 'https://picsum.photos/800/600' });
    setModalType('MARKETING');
  };

  const openAddResource = () => {
    setFormData({ title: '', type: 'PDF', size: '1.0 MB' });
    setModalType('RESOURCE');
  };

  const handleSave = () => {
    if (modalType === 'TEAM' && editingItem) {
        updateTeam({
            ...editingItem,
            leaderName: formData.leaderName,
            topPerformer: {
                ...editingItem.topPerformer,
                name: formData.topName,
                salesVolume: Number(formData.salesVolume),
                image: formData.topImage
            }
        });
    } else if (modalType === 'MARKETING') {
        const newItem: MarketingItem = {
            id: Date.now().toString(),
            title: formData.title,
            description: formData.description,
            type: formData.type,
            thumbnailUrl: formData.thumbnailUrl,
            date: 'الآن'
        };
        addMarketingItem(newItem);
    } else if (modalType === 'RESOURCE') {
        const newItem: ResourceItem = {
            id: Date.now().toString(),
            title: formData.title,
            type: formData.type,
            size: formData.size,
            url: '#'
        };
        addResource(newItem);
    }
    setModalType(null);
    setEditingItem(null);
  };

  const handleVote = (optionId: string) => {
    if (selectedPollOption) return;
    const updatedOptions = poll.options.map(opt => 
      opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
    );
    updatePoll({ ...poll, options: updatedOptions, totalVotes: poll.totalVotes + 1 });
    setSelectedPollOption(optionId);
  };

  const handleAssistantSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userMsg = chatMessage;
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setChatMessage('');
    setIsChatting(true);

    const response = await askAssistant(userMsg);
    setChatHistory(prev => [...prev, { role: 'ai', text: response }]);
    setIsChatting(false);
  };

  return (
    <div className="space-y-10 pb-20">
      
      {/* Admin Control Bar */}
      <div className="flex items-center justify-end gap-3 mb-4">
        {isEditMode && (
           <button 
             onClick={() => { if(confirm('هل أنت متأكد من استعادة البيانات الافتراضية؟')) resetData(); }}
             className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1"
           >
             <RotateCcw size={12} /> استعادة الافتراضي
           </button>
        )}
        <div className="flex items-center gap-2 bg-efid-card border border-white/10 rounded-full p-1 pl-4">
          <span className={`text-xs font-bold ${isEditMode ? 'text-green-400' : 'text-gray-500'}`}>
            {isEditMode ? 'وضع التعديل مفعل' : 'وضع التعديل'}
          </span>
          <button 
            onClick={() => setIsEditMode(!isEditMode)}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isEditMode ? 'bg-green-500 text-black' : 'bg-gray-800 text-gray-400'}`}
          >
            {isEditMode ? <Settings size={16} className="animate-spin-slow" /> : <Edit2 size={16} />}
          </button>
        </div>
      </div>

      {/* Top Achievers Banner */}
      <section className={`bg-gradient-to-r from-gray-900 to-black border ${isEditMode ? 'border-dashed border-green-500/50' : 'border-white/10'} rounded-2xl p-6 relative overflow-hidden transition-all`}>
        {isEditMode && <div className="absolute top-2 left-2 bg-green-500 text-black text-[10px] font-bold px-2 py-0.5 rounded">Editable Header</div>}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-right">
            <div className="flex items-center gap-2 mb-2">
              <Star className="text-yellow-400 fill-yellow-400" size={20} />
              <span className="text-yellow-400 font-bold tracking-wider text-sm uppercase">Hall of Fame</span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">TOP ACHIEVERS</h2>
            <p className="text-gray-400 text-sm max-w-md">
              نحتفل اليوم بشركاء النجاح الذين حققوا أرقاماً قياسية هذا الشهر. تفانيهم هو سر ريادتنا.
            </p>
          </div>
          <div className="flex -space-x-4 space-x-reverse">
             {[1, 2, 3].map((i) => (
               <img 
                 key={i} 
                 src={`https://picsum.photos/id/${1030 + i}/100/100`} 
                 alt="Achiever" 
                 className="w-16 h-16 rounded-full border-2 border-black object-cover"
               />
             ))}
             <div className="w-16 h-16 rounded-full bg-gray-800 border-2 border-black flex items-center justify-center text-white text-xs font-bold">
               +5
             </div>
          </div>
        </div>
      </section>

      {/* Teams Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">TEAMS <span className="text-gray-500 font-light">PERFORMANCE</span></h2>
          <div className="h-px bg-white/10 flex-1 mx-6 hidden md:block"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {teams.map(team => (
            <TeamCard 
                key={team.id} 
                team={team} 
                isEditMode={isEditMode}
                onEdit={() => openEditTeam(team)}
            />
          ))}
        </div>
      </section>

      {/* Marketing Feeds */}
      <section className={`relative ${isEditMode ? 'p-4 border border-dashed border-white/20 rounded-2xl' : ''}`}>
        <div className="flex items-center justify-between mb-2">
            <div>{/* Title handled inside component */}</div>
             {isEditMode && (
                <button 
                  onClick={openAddMarketing}
                  className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg font-bold hover:bg-gray-200 transition-colors"
                >
                  <Plus size={16} /> إضافة جديد
                </button>
             )}
        </div>
        <MarketingFeed 
            feeds={marketingFeeds} 
            isEditMode={isEditMode}
            onDelete={deleteMarketingItem}
        />
      </section>

      {/* Utilities Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Quick Poll */}
        <div className={`bg-efid-card border ${isEditMode ? 'border-dashed border-green-500/50' : 'border-white/5'} rounded-2xl p-6 relative`}>
          {isEditMode && (
             <button className="absolute top-4 left-4 text-green-400 hover:text-white" onClick={() => alert("ميزة تعديل السؤال قادمة قريباً")}>
                <Edit2 size={16} />
             </button>
          )}
          <h3 className="text-lg font-bold text-white mb-4">تصويت سريع</h3>
          <p className="text-gray-400 text-sm mb-6">{poll.question}</p>
          <div className="space-y-3">
            {poll.options.map(option => {
              const percentage = Math.round((option.votes / poll.totalVotes) * 100) || 0;
              return (
                <div 
                  key={option.id} 
                  onClick={() => handleVote(option.id)}
                  className={`relative p-3 rounded-xl border cursor-pointer transition-all overflow-hidden ${
                    selectedPollOption === option.id 
                    ? 'border-white bg-white/5' 
                    : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <div 
                    className="absolute top-0 left-0 bottom-0 bg-white/5 transition-all duration-1000" 
                    style={{ width: selectedPollOption ? `${percentage}%` : '0%' }} 
                  />
                  <div className="relative flex justify-between items-center z-10">
                    <span className="text-sm text-gray-200">{option.text}</span>
                    {selectedPollOption && <span className="text-xs font-bold text-white">{percentage}%</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Resources / PDF */}
        <div className={`bg-efid-card border ${isEditMode ? 'border-dashed border-green-500/50' : 'border-white/5'} rounded-2xl p-6 relative`}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-white">الموارد والمستندات</h3>
            {isEditMode ? (
                 <button onClick={openAddResource} className="bg-green-500 text-black p-2 rounded-lg hover:bg-green-400 transition-colors">
                    <Plus size={16} />
                 </button>
            ) : (
                <button className="bg-white text-black p-2 rounded-lg hover:bg-gray-200 transition-colors">
                    <FileText size={16} />
                </button>
            )}
          </div>
          <div className="space-y-4 max-h-60 overflow-y-auto custom-scrollbar pr-2">
            {resources.map(res => (
              <div key={res.id} className="flex items-center justify-between p-3 bg-black/40 rounded-xl border border-white/5 hover:border-white/20 transition-all cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-xs font-bold text-gray-400 group-hover:bg-white group-hover:text-black transition-colors">
                    {res.type}
                  </div>
                  <div>
                    <p className="text-sm text-white font-medium">{res.title}</p>
                    <p className="text-[10px] text-gray-500">{res.size}</p>
                  </div>
                </div>
                {isEditMode ? (
                     <button onClick={() => deleteResource(res.id)} className="text-red-500 hover:text-red-400 p-2">
                        <Trash2 size={16} />
                     </button>
                ) : (
                    <button className="text-gray-500 hover:text-white">
                        <Send size={14} className="transform rotate-45" />
                    </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Calendar Widget (Simplified) */}
        <div className="bg-efid-card border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-0"></div>
            <img src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=2068&auto=format&fit=crop" alt="Event" className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center border border-white/20 mb-4 mx-auto">
                <span className="text-red-500 font-bold text-sm">FEB</span>
                <span className="text-white font-bold text-2xl">24</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">الاجتماع الشهري</h3>
              <p className="text-gray-400 text-sm mb-4">مناقشة أهداف الربع الأول</p>
              <button className="px-6 py-2 bg-white text-black text-sm font-bold rounded-full hover:scale-105 transition-transform">
                إضافة للتقويم
              </button>
            </div>
        </div>

      </div>

      {/* Floating Chat Button */}
      <div className="fixed bottom-6 left-6 z-50">
        <button 
          onClick={() => setAssistantOpen(!assistantOpen)}
          className="w-14 h-14 bg-white text-black rounded-full shadow-lg shadow-white/10 flex items-center justify-center hover:scale-110 transition-transform"
        >
          <MessageCircle size={24} />
        </button>
      </div>

      {/* AI Assistant Panel */}
      {assistantOpen && (
        <div className="fixed bottom-24 left-6 w-80 md:w-96 bg-gray-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50 animate-fade-in flex flex-col max-h-[500px]">
          <div className="p-4 border-b border-white/10 bg-black flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <h3 className="font-bold text-white">مساعد EFID</h3>
            </div>
            <button onClick={() => setAssistantOpen(false)} className="text-gray-500 hover:text-white">✕</button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black/95">
            <div className="bg-gray-800 p-3 rounded-xl rounded-tr-none self-end text-sm text-gray-200">
              مرحباً! كيف يمكنني مساعدتك اليوم في المبيعات أو التسويق؟
            </div>
            {chatHistory.map((msg, idx) => (
               <div key={idx} className={`p-3 rounded-xl max-w-[85%] text-sm ${msg.role === 'user' ? 'bg-white text-black self-start rounded-tl-none ml-auto' : 'bg-gray-800 text-gray-200 self-end rounded-tr-none'}`}>
                 {msg.text}
               </div>
            ))}
            {isChatting && <div className="text-xs text-gray-500 animate-pulse">جاري الكتابة...</div>}
          </div>

          <form onSubmit={handleAssistantSubmit} className="p-3 bg-black border-t border-white/10 flex gap-2">
            <input 
              type="text" 
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              placeholder="اكتب رسالتك..." 
              className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:border-white focus:outline-none"
            />
            <button type="submit" className="bg-white text-black p-2 rounded-lg hover:bg-gray-200">
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      {/* Feedback Section */}
      <section className="bg-efid-card border border-white/5 rounded-2xl p-8 text-center mt-12">
        <h3 className="text-xl font-bold text-white mb-2">رأيك يهمنا</h3>
        <p className="text-gray-500 text-sm mb-6 max-w-lg mx-auto">شاركنا مقترحاتك أو ملاحظاتك بشكل سري تماماً للمساعدة في تطوير بيئة العمل.</p>
        <div className="max-w-xl mx-auto relative">
           <textarea 
             value={feedback}
             onChange={(e) => setFeedback(e.target.value)}
             className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white text-sm focus:border-white/30 outline-none h-32 resize-none"
             placeholder="اكتب رسالتك هنا..."
           />
           <button 
             onClick={() => { setFeedback(''); alert('تم إرسال ملاحظاتك بنجاح'); }}
             className="absolute bottom-4 left-4 bg-white text-black px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-gray-200 transition-colors"
           >
             إرسال
           </button>
        </div>
      </section>

      {/* --- EDIT MODALS --- */}
      
      {/* Edit Team Modal */}
      <Modal
        isOpen={modalType === 'TEAM'}
        onClose={() => setModalType(null)}
        title="تعديل بيانات الفريق"
        onSave={handleSave}
      >
        <div className="space-y-4">
            <div>
                <label className="block text-xs text-gray-500 mb-1">اسم قائد الفريق</label>
                <input 
                    type="text" 
                    className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-white"
                    value={formData.leaderName || ''}
                    onChange={(e) => setFormData({...formData, leaderName: e.target.value})}
                />
            </div>
            <div className="border-t border-white/10 pt-4">
                <p className="text-sm font-bold text-white mb-3">الأعلى مبيعاً (Top Sales)</p>
                <div className="space-y-3">
                    <div>
                        <label className="block text-xs text-gray-500 mb-1">الاسم</label>
                        <input 
                            type="text" 
                            className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-white"
                            value={formData.topName || ''}
                            onChange={(e) => setFormData({...formData, topName: e.target.value})}
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-gray-500 mb-1">حجم المبيعات (مليون)</label>
                        <input 
                            type="number" 
                            className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-white"
                            value={formData.salesVolume || ''}
                            onChange={(e) => setFormData({...formData, salesVolume: e.target.value})}
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-gray-500 mb-1">رابط الصورة</label>
                        <input 
                            type="text" 
                            className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-white"
                            value={formData.topImage || ''}
                            onChange={(e) => setFormData({...formData, topImage: e.target.value})}
                        />
                    </div>
                </div>
            </div>
        </div>
      </Modal>

      {/* Add Marketing Modal */}
      <Modal
        isOpen={modalType === 'MARKETING'}
        onClose={() => setModalType(null)}
        title="إضافة محتوى تسويقي"
        onSave={handleSave}
      >
        <div className="space-y-4">
            <div>
                <label className="block text-xs text-gray-500 mb-1">العنوان</label>
                <input 
                    type="text" 
                    className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-white"
                    value={formData.title || ''}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
            </div>
            <div>
                <label className="block text-xs text-gray-500 mb-1">الوصف</label>
                <textarea 
                    className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-white h-24"
                    value={formData.description || ''}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
            </div>
            <div className="flex gap-4">
                <div className="flex-1">
                    <label className="block text-xs text-gray-500 mb-1">النوع</label>
                    <select 
                        className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-white"
                        value={formData.type || 'IMAGE'}
                        onChange={(e) => setFormData({...formData, type: e.target.value})}
                    >
                        <option value="IMAGE">صورة</option>
                        <option value="VIDEO">فيديو</option>
                    </select>
                </div>
                <div className="flex-[2]">
                    <label className="block text-xs text-gray-500 mb-1">رابط الصورة المصغرة</label>
                    <input 
                        type="text" 
                        className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-white"
                        value={formData.thumbnailUrl || ''}
                        onChange={(e) => setFormData({...formData, thumbnailUrl: e.target.value})}
                    />
                </div>
            </div>
        </div>
      </Modal>

      {/* Add Resource Modal */}
      <Modal
        isOpen={modalType === 'RESOURCE'}
        onClose={() => setModalType(null)}
        title="رفع ملف جديد"
        onSave={handleSave}
      >
        <div className="space-y-4">
            <div>
                <label className="block text-xs text-gray-500 mb-1">اسم الملف</label>
                <input 
                    type="text" 
                    className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-white"
                    value={formData.title || ''}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
            </div>
            <div className="flex gap-4">
                <div className="flex-1">
                    <label className="block text-xs text-gray-500 mb-1">نوع الملف</label>
                    <select 
                        className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-white"
                        value={formData.type || 'PDF'}
                        onChange={(e) => setFormData({...formData, type: e.target.value})}
                    >
                        <option value="PDF">PDF</option>
                        <option value="DOC">Word</option>
                        <option value="IMAGE">Image</option>
                    </select>
                </div>
                <div className="flex-1">
                    <label className="block text-xs text-gray-500 mb-1">الحجم</label>
                    <input 
                        type="text" 
                        placeholder="e.g 2.5 MB"
                        className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-white"
                        value={formData.size || ''}
                        onChange={(e) => setFormData({...formData, size: e.target.value})}
                    />
                </div>
            </div>
            <div className="p-4 border border-dashed border-white/20 rounded-xl text-center text-gray-500 hover:border-white/40 hover:bg-white/5 transition-all cursor-pointer">
                <p>اضغط لرفع الملف (محاكاة)</p>
            </div>
        </div>
      </Modal>

    </div>
  );
};