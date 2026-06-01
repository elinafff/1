/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Pet, Message, ChatSession, User } from '../types';
import { 
  Send, Sparkles, AlertCircle, CheckCircle2, ShieldAlert, BadgeAlert,
  Info, RefreshCw, Trash2, Heart, ShieldQuestion, HelpCircle,
  Menu, Stethoscope, Clock, PlusCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { analyzeSymptom } from '../data/mockAi';

interface ChatAreaProps {
  user: User;
  activeChat: ChatSession;
  activePet: Pet | null;
  pets: Pet[];
  onSendMessage: (content: string, medicalAnalysis?: Message['medicalData']) => void;
  onClearChat: () => void;
  onToggleSidebar: () => void;
  onAddPetClick: () => void;
  onNewChat: () => void;
}

export default function ChatArea({
  user,
  activeChat,
  activePet,
  pets,
  onSendMessage,
  onClearChat,
  onToggleSidebar,
  onAddPetClick,
  onNewChat,
}: ChatAreaProps) {
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom when new messages show up
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeChat.messages, isTyping]);

  // Preset quick suggestion prompts
  const suggestions = [
    {
      title: "空腹呕吐",
      label: "狗狗早上吐黄水白沫，精神还可以，怎么护理？",
    },
    {
      title: "软便腹泻",
      label: "猫咪最近频繁拉软便，可能是什么原因引发的？",
    },
    {
      title: "红疹脱皮",
      label: "下腹部起红疹且频繁挠，像猫癣吗？怎么止痒？",
    },
    {
      title: "不吃绝食",
      label: "爱宠突然食欲不好，精神委靡趴着不动，严重吗？",
    }
  ];

  const handleSend = (textToSend: string) => {
    const text = textToSend.trim();
    if (!text) return;

    // Trigger user sending
    onSendMessage(text);
    setInputValue('');
    setIsTyping(true);

    // Simulate Gemini's computational latency before response
    setTimeout(() => {
      // Analyze symptom based on the core diagnostic engine
      const analysis = analyzeSymptom(text, activePet || undefined);
      
      const medicalData: Message['medicalData'] = analysis.symptomSeverity ? {
        symptomSeverity: analysis.symptomSeverity,
        triageRecommendation: analysis.triageRecommendation,
        possibleCauses: analysis.possibleCauses,
        careSteps: analysis.careSteps
      } : undefined;

      setIsTyping(false);
      onSendMessage(analysis.text, medicalData);
    }, 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(inputValue);
  };

  // Determine time-of-day greeting (like Gemini)
  const getGreeting = () => {
    const hr = new Date().getHours();
    if (hr >= 5 && hr < 12) return '早上好';
    if (hr >= 12 && hr < 18) return '下午好';
    return '晚上好';
  };

  const getSeverityStyles = (severity: 'info' | 'warning' | 'critical') => {
    switch (severity) {
      case 'critical':
        return {
          bannerBg: 'bg-rose-50 border-rose-200 text-rose-800',
          accentColor: 'text-rose-600',
          badgeBg: 'bg-rose-100 text-rose-800 border-rose-200',
          icon: <BadgeAlert className="h-5 w-5 text-rose-600 flex-shrink-0" />,
        };
      case 'warning':
        return {
          bannerBg: 'bg-amber-50 border-amber-200 text-amber-800',
          accentColor: 'text-amber-600',
          badgeBg: 'bg-amber-100 text-amber-800 border-amber-200',
          icon: <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0" />,
        };
      default:
        return {
          bannerBg: 'bg-sky-50 border-sky-100 text-sky-800',
          accentColor: 'text-sky-600',
          badgeBg: 'bg-sky-100 text-sky-700 border-sky-200',
          icon: <Info className="h-5 w-5 text-sky-600 flex-shrink-0" />,
        };
    }
  };

  return (
    <div id="chat-area-root" className="flex-1 flex flex-col h-full bg-slate-50 relative min-w-0">
      
      {/* Top action header navigation */}
      <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-4 z-20 flex-shrink-0">
        
        {/* Toggle mobile sidebar */}
        <div className="flex items-center gap-3">
          <button
            id="mobile-sidebar-hamburger"
            onClick={onToggleSidebar}
            className="p-1.5 hover:bg-slate-100 text-slate-600 rounded-lg md:hidden transition-colors"
          >
            <Menu className="h-5 w-5" />
          </button>
          
          {/* Active Consultation Context block */}
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 bg-emerald-500 rounded-full animate-pulse" />
            <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <span>宠物智能问诊台</span>
              <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded-full text-[10px] font-normal">
                {activePet ? `当前患宠：${activePet.name}` : '通用咨询'}
              </span>
            </div>
          </div>
        </div>

        {/* Clear active logs button & stats */}
        <div className="flex items-center gap-2">
          {/* New Chat Button */}
          <button
            id="chat-area-new-chat-btn"
            onClick={onNewChat}
            className="py-1.5 px-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 shadow-2xs border border-indigo-100/50 cursor-pointer"
            title="开启全新咨询会话"
          >
            <PlusCircle className="h-4 w-4" />
            <span>新建咨询</span>
          </button>

          {activeChat.messages.length > 0 && (
            <button
              id="clear-chat-log-btn"
              onClick={onClearChat}
              className="py-1.5 px-3 hover:bg-rose-50 text-slate-500 hover:text-rose-600 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
              title="清空当前会话"
            >
              <Trash2 className="h-4 w-4" />
              <span className="hidden sm:inline">清空会话</span>
            </button>
          )}

          {/* Connected state badge */}
          <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold">
            <Stethoscope className="h-3.5 w-3.5 text-indigo-500" />
            <span>智能诊阅就绪</span>
          </div>
        </div>
      </header>

      {/* Main chat history canvas */}
      <div id="chat-messages-scroll-area" className="flex-1 overflow-y-auto px-4 py-6 custom-scrollbar space-y-6">
        
        {activeChat.messages.length === 0 ? (
          
          /* Empty State - Gemini Greeting Mockup */
          <div className="max-w-3xl mx-auto py-8 sm:py-16 space-y-8 select-none">
            
            {/* Header greeting */}
            <div className="space-y-2">
              <motion.h2 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight"
              >
                <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
                  {getGreeting()}，{user.nickname}
                </span>
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="text-base sm:text-lg text-slate-400 font-medium"
              >
                我是您的宠物大健康智能管家。今天，我们要给 {activePet ? <strong className="text-indigo-600 font-bold">{activePet.name}</strong> : '宝贝'} 咨询什么健康情况？
              </motion.p>
            </div>

            {/* Active pet visual status card */}
            {activePet ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-2xl bg-white text-2xl flex items-center justify-center border border-indigo-100 shadow-xs flex-shrink-0">
                    {activePet.type === 'dog' ? '🐶' : activePet.type === 'cat' ? '🐱' : activePet.type === 'bird' ? '🐦' : activePet.type === 'hamster' ? '🐹' : '🦎'}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      {activePet.name}
                      <span className="px-1.5 py-0.5 bg-indigo-100 text-indigo-700 rounded-md text-[9px] font-semibold">
                        已加载档案病例
                      </span>
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      品种：{activePet.breed} &nbsp;|&nbsp; 年龄：{activePet.ageYears > 0 ? `${activePet.ageYears}岁` : ''}{activePet.ageMonths > 0 ? `${activePet.ageMonths}个月` : ''} &nbsp;|&nbsp; 体重：{activePet.weight}kg
                    </p>
                  </div>
                </div>
                <div className="text-[10px] text-indigo-600 font-semibold bg-white px-3 py-1.5 rounded-xl border border-indigo-100 flex items-center gap-1">
                  <Heart className="h-3.5 w-3.5 text-pink-500 animate-pulse" />
                  <span>问核答案已针对此档案进行专向算法校准</span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="p-4 bg-slate-100 rounded-3xl flex items-center justify-between gap-4 border border-dashed border-slate-200"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">📊</span>
                  <div className="text-xs text-slate-600">
                    您正处于通用咨询模式。为了获取更贴切的就医与配餐指导，建议您建立爱宠专属档案。
                  </div>
                </div>
                {pets.length > 0 ? (
                  <span className="text-[10px] font-semibold text-indigo-600 shrink-0">
                    在侧边栏挑选宠物查看
                  </span>
                ) : (
                  <button
                    id="recommend-create-pet-btn"
                    onClick={onAddPetClick}
                    className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-semibold shrink-0"
                  >
                    + 添加宠物
                  </button>
                )}
              </motion.div>
            )}

            {/* Quick helper grid cards */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">快捷咨询主题建议</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {suggestions.map((suggestion, index) => (
                  <motion.button
                    id={`suggestion-card-${index}`}
                    key={index}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + index * 0.05, duration: 0.5 }}
                    onClick={() => handleSend(suggestion.label)}
                    className="p-4 bg-white hover:bg-indigo-50/20 border border-slate-150 hover:border-indigo-200 rounded-2xl text-left transition-all active:scale-[0.99] hover:shadow-xs group"
                  >
                    <div className="text-xs font-bold text-indigo-800 flex items-center gap-1">
                      <Sparkles className="h-3.5 w-3.5 text-indigo-500 flex-shrink-0" />
                      <span>{suggestion.title}</span>
                    </div>
                    <p className="text-slate-500 text-[11px] mt-1.5 leading-relaxed group-hover:text-slate-700">
                      “ {suggestion.label} ”
                    </p>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* AI Warning disclaimer note */}
            <div className="p-3 bg-indigo-50/30 rounded-2xl border border-indigo-100/50 flex gap-2.5 items-start text-[10px] text-slate-500">
              <HelpCircle className="h-4.5 w-4.5 text-indigo-400 flex-shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong>免责声明：</strong>
                本系统的咨询回复是由高度调优的医疗数据模型结合临床常识生成，不能完全代替线下诊疗主诊兽医师的物理听诊与生化化验检查。若爱宠出现持续高热、休克、剧烈吐血、或误食剧毒物品等危急情况，请务必立即送往附近正规宠物大医院开路抢救！
              </p>
            </div>

          </div>

        ) : (

          /* Chat Thread List */
          <div className="max-w-3xl mx-auto space-y-6">
            {activeChat.messages.map((message) => {
              const isUser = message.sender === 'user';
              
              return (
                <div 
                  id={`msg-block-${message.id}`}
                  key={message.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'} w-full items-start gap-4`}
                >
                  {/* AI Spark Logo on left if AI message */}
                  {!isUser && (
                    <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-0.5 shadow-md shadow-indigo-100 flex-shrink-0 mt-0.5 flex items-center justify-center">
                      <div className="h-full w-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                        <Sparkles className="h-4 w-4 text-indigo-400" />
                      </div>
                    </div>
                  )}

                  {/* Message body bubbles */}
                  <div className={`flex flex-col max-w-[85%] ${isUser ? 'items-end' : 'items-start'}`}>
                    
                    {/* Time indicator line */}
                    <div className="text-[9px] text-slate-400 mb-1 flex items-center gap-1 font-mono">
                      <Clock className="h-3 w-3" />
                      <span>{message.timestamp}</span>
                    </div>

                    <div 
                      id={`msg-bubble-${message.id}`}
                      className={`px-4.5 py-3 rounded-2xl text-xs leading-relaxed ${
                        isUser 
                          ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-tr-xs' 
                          : 'bg-white border border-slate-150 text-slate-800 rounded-tl-xs shadow-xs'
                      }`}
                    >
                      {/* Formatted body content */}
                      {message.content.split('\n').map((para, i) => {
                        // Check if it's bullet list item
                        if (para.startsWith('**') || para.startsWith('- ') || para.startsWith('* ')) {
                          return (
                            <p key={i} className="my-1 text-slate-700">
                              {para.replace(/\*\*/g, '')}
                            </p>
                          );
                        }
                        return (
                          <p key={i} className={i > 0 ? "mt-2.5" : ""}>
                            {para}
                          </p>
                        );
                      })}

                      {/* Display dedicated medical tags if attached */}
                      {message.medicalData && (
                        <div id={`medical-card-${message.id}`} className="mt-4 pt-3.5 border-t border-slate-100 space-y-3.5">
                          
                          {/* Alert recommendation banner */}
                          {message.medicalData.triageRecommendation && (
                            <div className={`p-3 rounded-xl border flex items-center gap-2.5 ${
                              getSeverityStyles(message.medicalData.symptomSeverity || 'info').bannerBg
                            }`}>
                              {getSeverityStyles(message.medicalData.symptomSeverity || 'info').icon}
                              <div>
                                <div className="font-extrabold text-[11px]">医疗导诊研判：</div>
                                <div className="text-[10px] mt-0.5 leading-relaxed">
                                  {message.medicalData.triageRecommendation}
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Possible Causes tags */}
                          {message.medicalData.possibleCauses && (
                            <div className="space-y-1">
                              <span className="text-[10px] font-bold text-slate-500 uppercase">临床鉴别参考方向：</span>
                              <div className="flex flex-wrap gap-1.5 pt-1">
                                {message.medicalData.possibleCauses.map((cause, causeIdx) => (
                                  <span 
                                    id={`cause-tag-${causeIdx}`}
                                    key={causeIdx}
                                    className="px-2 py-1 bg-slate-100/80 border border-slate-200 text-slate-600 text-[10px] rounded-lg"
                                  >
                                    🔍 {cause}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Action care checklist */}
                          {message.medicalData.careSteps && (
                            <div className="space-y-2 bg-slate-50 p-3 rounded-xl border border-slate-150">
                              <div className="text-[10px] font-bold text-indigo-900 uppercase flex items-center gap-1">
                                <CheckCircle2 className="h-3.5 w-3.5 text-indigo-600" />
                                <span>在家干预与医学护理规程：</span>
                              </div>
                              <ul className="space-y-1.5 pt-1">
                                {message.medicalData.careSteps.map((step, stepIdx) => (
                                  <li 
                                    id={`care-step-item-${stepIdx}`}
                                    key={stepIdx}
                                    className="text-[10px] text-slate-600 flex items-start gap-1.5 leading-relaxed"
                                  >
                                    <span className="bg-indigo-100 text-indigo-700 h-3.5 w-3.5 rounded-full flex items-center justify-center font-bold text-[8px] flex-shrink-0 mt-0.5">
                                      {stepIdx + 1}
                                    </span>
                                    <span>
                                      {step.replace(/\*\*/g, '')}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                        </div>
                      )}
                    </div>
                  </div>

                  {/* High Quality User avatar label */}
                  {isUser && (
                    <img
                      id="msg-sender-avatar"
                      src={user.avatarUrl}
                      alt={user.nickname}
                      className="h-8.5 w-8.5 rounded-full object-cover border border-slate-200 flex-shrink-0"
                    />
                  )}
                </div>
              );
            })}

            {/* Waiting loader container */}
            {isTyping && (
              <div id="ai-loading-anim-block" className="flex justify-start w-full items-start gap-4">
                <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 p-0.5 flex-shrink-0 flex items-center justify-center">
                  <div className="h-full w-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                    <Sparkles className="h-4 w-4 text-indigo-400 animate-spin" />
                  </div>
                </div>
                <div className="bg-white border border-slate-100 shadow-xs px-4.5 py-3 rounded-2xl text-xs text-slate-400 rounded-tl-xs flex items-center gap-2">
                  <span className="flex gap-1">
                    <span className="h-2 w-2 bg-indigo-500 rounded-full animate-bounce delay-100" />
                    <span className="h-2 w-2 bg-indigo-500 rounded-full animate-bounce delay-250" />
                    <span className="h-2 w-2 bg-indigo-500 rounded-full animate-bounce delay-500" />
                  </span>
                  <span>智能诊断核心正在研判病情，请稍后...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Persistent floating footer panel with chat inputs */}
      <footer className="bg-white border-t border-slate-100 p-3 sm:p-4 flex-shrink-0 select-none">
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="relative">
            <input
              id="medical-question-input"
              type="text"
              placeholder={activePet ? `描述 ${activePet.name} 的呕吐、软便、掉毛等异常表现...` : "输入您爱宠的具体症状，让我们开始诊断..."}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full pl-4.5 pr-12 py-3.5 bg-slate-50 focus:bg-white border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-xs rounded-2xl text-slate-800 placeholder-slate-400 shadow-xs focus:outline-none transition-all"
              required
              disabled={isTyping}
            />
            {/* Submit Icon btn */}
            <button
              id="send-question-submit-btn"
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className={`absolute right-2 top-2 h-9 w-9 bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center rounded-xl hover:brightness-110 active:scale-95 transition-all text-center ${
                !inputValue.trim() || isTyping ? 'opacity-40 cursor-not-allowed' : ''
              }`}
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          {/* Prompt micro-alert */}
          <div className="flex items-center justify-between mt-2.5 px-1">
            <span className="text-[10px] text-slate-400">
              * 目前支持疾病、免疫、驱虫及日常膳食纯文字分析，严禁乱用药物。
            </span>
            <span className="text-[10px] p-0.5 bg-indigo-50 text-indigo-500 rounded-md font-semibold font-mono">
              v1.5 Beta.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
