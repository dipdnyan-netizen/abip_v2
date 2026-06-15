// ABIP V2 - Premium Mobile-First Dashboard Component (Next.js & React)
// Design: Sleek Dark Mode, Glassmorphism, Harmonic Gradients & Micro-animations
// Language: 100% Marathi (मराठी)

import React, { useState } from 'react';

export default function MarathiDashboard() {
  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAIChat, setShowAIChat] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: 'नमस्कार! मी आपला ABIP V2 AI सहाय्यक आहे. मी तुम्हाला नागरिकांचे विश्लेषण आणि शोध घेण्यास मदत करू शकतो. प्रश्न विचारा, उदा. "६० वर्षांवरील महिला किती?"' }
  ]);
  const [chatInput, setChatInput] = useState('');

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');

    // AI प्रतिसाद नक्कल (Simulated AI response in Marathi)
    setTimeout(() => {
      let botResponse = 'माफ करा, या प्रश्नाचे अचूक उत्तर शोधण्यासाठी मला अधिक डेटाची आवश्यकता आहे. कृपया विशिष्ट वयोगट किंवा गाव निवडा.';
      if (userMsg.includes('महिला') && (userMsg.includes('६०') || userMsg.includes('60'))) {
        botResponse = 'मेहकर शहरात ६० वर्षांवरील एकूण **१४५** महिला नागरिक आहेत. पैकी ९२ महिलांना संजय गांधी निराधार योजनेचा लाभ मिळत आहे.';
      } else if (userMsg.includes('पाटील')) {
        botResponse = 'पाटील आडनावाची एकूण **३८ कुटुंबे** आणि **१६८ नागरिक** वॉर्ड क्रमांक २ आणि ३ मध्ये नोंदणीकृत आहेत.';
      }
      setChatMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-16 md:pb-0">
      {/* १. मुख्य कंटेनर (Sidebar + Main Content) */}
      <div className="flex">
        
        {/* डेस्कटॉप साईडबार (Desktop Sidebar) - Hidden on Mobile */}
        <aside className="hidden md:flex flex-col w-64 bg-slate-900 border-r border-slate-800 min-h-screen p-5 space-y-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-500 to-red-600 flex items-center justify-center font-bold text-white">A</div>
            <span className="text-xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">ABIP V2</span>
          </div>
          
          <nav className="space-y-2 flex-1">
            <button onClick={() => setActiveTab('home')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${activeTab === 'home' ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-orange-900/30' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
              <span>🏠</span> <span className="font-medium">मुख्य डॅशबोर्ड</span>
            </button>
            <button onClick={() => setActiveTab('citizens')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${activeTab === 'citizens' ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-orange-900/30' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
              <span>👥</span> <span className="font-medium">नागरिक यादी</span>
            </button>
            <button onClick={() => setActiveTab('families')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${activeTab === 'families' ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-orange-900/30' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
              <span>👨‍👩‍👧‍👦</span> <span className="font-medium">कुटुंब विश्लेषण</span>
            </button>
            <button onClick={() => setActiveTab('booths')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${activeTab === 'booths' ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-orange-900/30' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
              <span>🗳️</span> <span className="font-medium">बूथ आकडेवारी</span>
            </button>
            <button onClick={() => setActiveTab('grievances')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${activeTab === 'grievances' ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-orange-900/30' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
              <span>⚠️</span> <span className="font-medium">तक्रार निवारण</span>
            </button>
          </nav>
          
          <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50 text-center">
            <p className="text-xs text-slate-400">लॉग इन युझर</p>
            <p className="text-sm font-semibold text-amber-400">विलास पाटील (Admin)</p>
          </div>
        </aside>

        {/* मुख्य युझर इंटरफेस (Main Content Area) */}
        <main className="flex-1 p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
          
          {/* हेडर (Header) */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">ABIP V2 नागरिक विश्लेषण</h1>
              <p className="text-sm text-slate-400">बूथ, प्रभाग आणि गावाचे रिअल-टाइम विश्लेषण आणि प्रगती अहवाल</p>
            </div>
            
            {/* प्रगत शोध बार (Advanced Search Bar) */}
            <div className="relative w-full md:w-96">
              <input
                type="text"
                placeholder="नाव, मोबाईल, बूथ किंवा घर क्रमांकाने शोधा..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-5 py-3 rounded-2xl bg-slate-900 border border-slate-800 focus:outline-none focus:border-amber-500 text-slate-100 text-sm transition-all duration-300 placeholder-slate-500 shadow-inner"
              />
              <button className="absolute right-2 top-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-300">
                शोधा
              </button>
            </div>
          </header>

          {/* आकडेवारी कार्ड्स ग्रिड (Stats Grid) */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="p-5 bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800/80 rounded-3xl hover:border-amber-500/30 hover:shadow-lg hover:shadow-orange-950/10 transition-all duration-300 group cursor-pointer">
              <div className="flex justify-between items-center mb-3">
                <span className="text-2xl">👥</span>
                <span className="text-xs font-semibold px-2 py-0.5 bg-green-500/10 text-green-400 rounded-full">+२.४%</span>
              </div>
              <h3 className="text-slate-400 text-xs md:text-sm font-medium">एकूण नागरिक</h3>
              <p className="text-2xl md:text-3xl font-black mt-1 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent group-hover:from-amber-400 group-hover:to-orange-500 transition-all duration-300">१२,४५०</p>
            </div>

            <div className="p-5 bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800/80 rounded-3xl hover:border-amber-500/30 hover:shadow-lg hover:shadow-orange-950/10 transition-all duration-300 group cursor-pointer">
              <div className="flex justify-between items-center mb-3">
                <span className="text-2xl">👩</span>
                <span className="text-xs font-semibold px-2 py-0.5 bg-purple-500/10 text-purple-400 rounded-full">महिला</span>
              </div>
              <h3 className="text-slate-400 text-xs md:text-sm font-medium">महिला नागरिक</h3>
              <p className="text-2xl md:text-3xl font-black mt-1 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent group-hover:from-purple-400 group-hover:to-pink-500 transition-all duration-300">५,८२०</p>
            </div>

            <div className="p-5 bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800/80 rounded-3xl hover:border-amber-500/30 hover:shadow-lg hover:shadow-orange-950/10 transition-all duration-300 group cursor-pointer">
              <div className="flex justify-between items-center mb-3">
                <span className="text-2xl">⚡</span>
                <span className="text-xs font-semibold px-2 py-0.5 bg-blue-500/10 text-blue-400 rounded-full">१८-२५ वय</span>
              </div>
              <h3 className="text-slate-400 text-xs md:text-sm font-medium">युवा नवमतदार</h3>
              <p className="text-2xl md:text-3xl font-black mt-1 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent group-hover:from-blue-400 group-hover:to-cyan-500 transition-all duration-300">१,९५०</p>
            </div>

            <div className="p-5 bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800/80 rounded-3xl hover:border-amber-500/30 hover:shadow-lg hover:shadow-orange-950/10 transition-all duration-300 group cursor-pointer">
              <div className="flex justify-between items-center mb-3">
                <span className="text-2xl">⚠️</span>
                <span className="text-xs font-semibold px-2 py-0.5 bg-red-500/10 text-red-400 rounded-full">८५% निवारण</span>
              </div>
              <h3 className="text-slate-400 text-xs md:text-sm font-medium">तक्रारी प्रलंबित</h3>
              <p className="text-2xl md:text-3xl font-black mt-1 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent group-hover:from-red-400 group-hover:to-orange-600 transition-all duration-300">४२</p>
            </div>

          </section>

          {/* विश्लेषण विभाग (Analytics & Action Panels) */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* १. गाव/बूथनिहाय तक्ता (Geographic Distribution Table) */}
            <div className="lg:col-span-2 p-6 bg-slate-900/60 border border-slate-800/80 rounded-3xl backdrop-blur-md">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span>📍</span> गावनिहाय लोकसंख्या आणि बूथ वितरण
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-300">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 font-medium">
                      <th className="py-3">गावचे नाव</th>
                      <th className="py-3">एकूण नागरिक</th>
                      <th className="py-3">पुरुष / महिला</th>
                      <th className="py-3">बूथ संख्या</th>
                      <th className="py-3">प्रगती</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-800/50 hover:bg-slate-800/20 transition-all">
                      <td className="py-3 font-semibold text-slate-100">मेहकर शहर</td>
                      <td className="py-3">६,४२०</td>
                      <td className="py-3">३,३०० / ३,१२०</td>
                      <td className="py-3">१४</td>
                      <td className="py-3 text-green-400">● ९५% पूर्ण</td>
                    </tr>
                    <tr className="border-b border-slate-800/50 hover:bg-slate-800/20 transition-all">
                      <td className="py-3 font-semibold text-slate-100">डोणगाव</td>
                      <td className="py-3">३,८५०</td>
                      <td className="py-3">१,९५० / १,९००</td>
                      <td className="py-3">८</td>
                      <td className="py-3 text-green-400">● ९२% पूर्ण</td>
                    </tr>
                    <tr className="border-b border-slate-800/50 hover:bg-slate-800/20 transition-all">
                      <td className="py-3 font-semibold text-slate-100">लोणी गवळी</td>
                      <td className="py-3">२,१८०</td>
                      <td className="py-3">१,१२० / १,०६०</td>
                      <td className="py-3">४</td>
                      <td className="py-3 text-yellow-400">● ८०% चालू</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* २. जलद ॲक्शन पॅनेल (Quick Action Menu) */}
            <div className="p-6 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800/80 rounded-3xl flex flex-col justify-between">
              <div>
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <span>⚙️</span> जलद क्रिया (Quick Actions)
                </h2>
                <div className="space-y-3">
                  <button className="w-full py-3 px-4 bg-gradient-to-r from-amber-500/10 to-orange-600/10 hover:from-amber-500/20 hover:to-orange-600/20 border border-amber-500/20 text-amber-400 text-sm font-semibold rounded-2xl transition-all duration-300 text-left flex justify-between items-center">
                    <span>📥 नवीन मतदार/नागरिक आयात</span>
                    <span>→</span>
                  </button>
                  <button className="w-full py-3 px-4 bg-slate-800/40 hover:bg-slate-800/70 border border-slate-700/50 text-slate-200 text-sm rounded-2xl transition-all duration-300 text-left flex justify-between items-center">
                    <span>📊 सर्वेक्षण अहवाल डाउनलोड</span>
                    <span>→</span>
                  </button>
                  <button className="w-full py-3 px-4 bg-slate-800/40 hover:bg-slate-800/70 border border-slate-700/50 text-slate-200 text-sm rounded-2xl transition-all duration-300 text-left flex justify-between items-center">
                    <span>📢 व्हॉट्सॲपवरून संदेश पाठवणे</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl text-white">
                <h4 className="font-bold text-sm">💡 AI शोध टीप</h4>
                <p className="text-xs mt-1 text-orange-100">मेहकरमधील 'पाटील' कुटुंब क्लस्टर्समध्ये ३ नवीन विभक्त कुटुंबे सापडली आहेत.</p>
              </div>
            </div>

          </section>

        </main>
      </div>

      {/* ३. फ्लोटिंग मराठी AI चॅटबॉट (Floating Marathi AI Chatbot) */}
      <div className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-50">
        {!showAIChat ? (
          <button
            onClick={() => setShowAIChat(true)}
            className="w-14 h-14 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full shadow-lg shadow-orange-900/40 flex items-center justify-center text-2xl hover:scale-110 active:scale-95 transition-all duration-300 border border-amber-400/30"
          >
            💬
          </button>
        ) : (
          <div className="w-80 md:w-96 h-[400px] bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5">
            {/* चॅट हेडर */}
            <div className="p-4 bg-gradient-to-r from-amber-500 to-orange-600 flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <span className="text-lg">🤖</span>
                <span className="font-bold text-white text-sm">मराठी AI संवाद सहाय्यक</span>
              </div>
              <button onClick={() => setShowAIChat(false)} className="text-white hover:text-slate-200 font-bold text-sm">✕</button>
            </div>
            
            {/* संदेश प्रवाह */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs md:text-sm">
              {chatMessages.map((msg, index) => (
                <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-3 rounded-2xl max-w-[80%] ${msg.sender === 'user' ? 'bg-amber-600 text-white rounded-tr-none' : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700/50'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
            
            {/* चॅट इनपुट */}
            <div className="p-3 bg-slate-950 border-t border-slate-800 flex gap-2">
              <input
                type="text"
                placeholder="मराठीत प्रश्न विचारा..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-amber-500 placeholder-slate-600"
              />
              <button
                onClick={handleSendMessage}
                className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl text-xs font-bold hover:from-amber-600 hover:to-orange-700 transition-all duration-300"
              >
                पाठवा
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ४. मोबाईल बॉटम नॅव्हिगेशन (Mobile Bottom Navigation Bar) - Mobile First Requirement */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-md border-t border-slate-800/80 px-6 py-2 flex justify-between z-40">
        <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center space-y-0.5 ${activeTab === 'home' ? 'text-amber-500' : 'text-slate-500'}`}>
          <span className="text-xl">🏠</span>
          <span className="text-[10px]">मुख्य</span>
        </button>
        <button onClick={() => setActiveTab('citizens')} className={`flex flex-col items-center space-y-0.5 ${activeTab === 'citizens' ? 'text-amber-500' : 'text-slate-500'}`}>
          <span className="text-xl">👥</span>
          <span className="text-[10px]">नागरिक</span>
        </button>
        <button onClick={() => setActiveTab('families')} className={`flex flex-col items-center space-y-0.5 ${activeTab === 'families' ? 'text-amber-500' : 'text-slate-500'}`}>
          <span className="text-xl">👨‍👩‍👧‍👦</span>
          <span className="text-[10px]">कुटुंब</span>
        </button>
        <button onClick={() => setActiveTab('booths')} className={`flex flex-col items-center space-y-0.5 ${activeTab === 'booths' ? 'text-amber-500' : 'text-slate-500'}`}>
          <span className="text-xl">🗳️</span>
          <span className="text-[10px]">बूथ</span>
        </button>
      </div>

    </div>
  );
}
