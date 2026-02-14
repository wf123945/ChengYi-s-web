import React, { useState, useEffect } from 'react';
import { Send, User, MessageSquareQuote, Quote } from 'lucide-react';

interface Message {
  id: string;
  name: string;
  content: string;
  date: string;
  avatarColor: string;
}

const AVATAR_COLORS = [
  'bg-red-100 text-red-500',
  'bg-orange-100 text-orange-500',
  'bg-green-100 text-green-500',
  'bg-blue-100 text-blue-500',
  'bg-purple-100 text-purple-500',
  'bg-pink-100 text-pink-500',
  'bg-teal-100 text-teal-500',
  'bg-indigo-100 text-indigo-500',
];

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    name: '奇异果小A',
    content: '期待成毅的新剧《赴山海》，哥哥要注意身体呀！一直支持你！💚',
    date: '2025-02-12',
    avatarColor: 'bg-green-100 text-green-600'
  },
  {
    id: '2',
    name: '诗诗',
    content: '莲花楼看了好几遍，李莲花真的是我心里的白月光。希望能早点看到《长安二十四计》！',
    date: '2025-02-10',
    avatarColor: 'bg-blue-100 text-blue-500'
  },
  {
    id: '3',
    name: '淇淇的猫',
    content: '愿你星途璀璨，平安喜乐。我们在身后永远陪着你~',
    date: '2025-02-08',
    avatarColor: 'bg-pink-100 text-pink-500'
  }
];

const Guestbook: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newName, setNewName] = useState('');
  const [newContent, setNewContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load messages from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('cy_guestbook_messages');
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (e) {
        setMessages(INITIAL_MESSAGES);
      }
    } else {
      setMessages(INITIAL_MESSAGES);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;

    setIsSubmitting(true);

    // Simulate a small network delay for better UX feel
    setTimeout(() => {
      const msg: Message = {
        id: Date.now().toString(),
        name: newName.trim() || '神秘果果',
        content: newContent.trim(),
        date: new Date().toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' }),
        avatarColor: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)]
      };

      const updated = [msg, ...messages];
      setMessages(updated);
      localStorage.setItem('cy_guestbook_messages', JSON.stringify(updated));
      
      setNewContent('');
      setNewName('');
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <div className="space-y-6">
       {/* Input Section */}
       <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
          <div className="flex items-center gap-2 mb-6">
            <MessageSquareQuote className="text-cyGreen" size={24} />
            <div>
              <h2 className="text-xl font-bold text-gray-800">温馨留言</h2>
              <p className="text-xs text-gray-400 mt-0.5">写下对成毅的祝福吧 ~</p>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
             <div>
               <textarea 
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="说点什么吧..."
                  className="w-full p-4 rounded-xl bg-gray-50 border-transparent focus:bg-white focus:border-cyGreen/30 focus:ring-2 focus:ring-cyGreen/20 transition-all text-sm resize-none h-28"
                  required
               />
             </div>
             
             <div className="flex gap-3">
               <div className="relative flex-1">
                  <User className="absolute left-3 top-3 text-gray-400" size={16} />
                  <input 
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="昵称 (选填)"
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-gray-50 border-transparent focus:bg-white focus:border-cyGreen/30 focus:ring-2 focus:ring-cyGreen/20 transition-all text-sm"
                    maxLength={12}
                  />
               </div>
               <button 
                  type="submit" 
                  disabled={isSubmitting || !newContent.trim()}
                  className="px-6 py-2.5 bg-cyGreen text-white rounded-xl font-medium hover:bg-cyGreenLight active:scale-95 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm shadow-cyGreen/20"
               >
                  {isSubmitting ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  ) : (
                    <Send size={16} />
                  )}
                  <span className="hidden sm:inline">发布</span>
               </button>
             </div>
          </form>
       </section>

       {/* Message List Section */}
       <div className="space-y-4 pb-10">
          {messages.map((msg) => (
            <div key={msg.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-50 animate-slide-up flex gap-4">
               <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-sm ${msg.avatarColor}`}>
                 {msg.name.charAt(0)}
               </div>
               <div className="flex-1">
                 <div className="flex justify-between items-baseline mb-1.5">
                   <h3 className="font-bold text-gray-800 text-sm">{msg.name}</h3>
                   <span className="text-xs text-gray-400 font-mono">{msg.date}</span>
                 </div>
                 <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                 <div className="mt-3 flex gap-4">
                    {/* Placeholder action buttons */}
                    <button className="text-gray-300 hover:text-red-400 text-xs flex items-center gap-1 transition-colors">
                      <Quote size={12} />
                      回复
                    </button>
                 </div>
               </div>
            </div>
          ))}
          
          {messages.length === 0 && (
            <div className="text-center py-12 text-gray-400">
               <p>还没有留言哦，快来抢沙发吧！</p>
            </div>
          )}
       </div>
       
       <div className="text-center text-xs text-cyGreen/40 font-mono">
         Made with ❤️ for Cheng Yi
       </div>
    </div>
  );
};

export default Guestbook;