/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Pet, ChatSession, User } from '../types';
import { 
  Plus, MessageSquare, PlusCircle, Settings, LogOut, 
  ChevronLeft, ChevronRight, Sparkles, AlertCircle, HeartCrack, ChevronUp, UserCheck,
  Trash2
} from 'lucide-react';

interface SidebarProps {
  user: User;
  pets: Pet[];
  chats: ChatSession[];
  activeChatId: string | null;
  activePetId: string | null;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onNewChat: () => void;
  onSelectChat: (chatId: string) => void;
  onSelectPet: (petId: string | null) => void;
  onAddPetClick: () => void;
  onLogout: () => void;
  onDeletePet: (petId: string) => void;
  onDeleteChat: (chatId: string) => void;
  onSettingsClick: () => void;
}

export default function Sidebar({
  user,
  pets,
  chats,
  activeChatId,
  activePetId,
  isOpen,
  setIsOpen,
  onNewChat,
  onSelectChat,
  onSelectPet,
  onAddPetClick,
  onLogout,
  onDeletePet,
  onDeleteChat,
  onSettingsClick,
}: SidebarProps) {
  const [showUserMenu, setShowUserMenu] = React.useState(false);

  // Get species emoji helper
  const getPetEmoji = (type: Pet['type']) => {
    switch (type) {
      case 'dog': return '🐶';
      case 'cat': return '🐱';
      case 'bird': return '🐦';
      case 'hamster': return '🐹';
      default: return '🦎';
    }
  };

  const activePetObject = pets.find((p) => p.id === activePetId);
  const filteredChats = chats.filter((chat) => {
    if (activePetId === null) {
      return !chat.petId;
    }
    return chat.petId === activePetId;
  });

  return (
    <div 
      id="sidebar-container"
      className={`fixed md:relative top-0 left-0 h-full bg-slate-900 border-r border-slate-800 text-slate-300 z-40 transition-all duration-300 flex flex-col justify-between ${
        isOpen ? 'w-64' : 'w-0 -translate-x-full md:w-16 md:translate-x-0'
      }`}
    >
      {/* Absolute Toggle Button in Side gutter */}
      <button
        id="sidebar-toggle-gutter"
        onClick={() => setIsOpen(!isOpen)}
        className="absolute -right-3.5 top-1/2 -translate-y-1/2 bg-slate-900 text-slate-400 p-0.5 hover:text-white rounded-r-md border-r border-y border-slate-800 hover:bg-slate-800 cursor-pointer hidden md:flex items-center justify-center z-50 h-20 shadow-lg"
        title={isOpen ? "收起侧边栏" : "展开侧边栏"}
      >
        {isOpen ? <ChevronLeft className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
      </button>

      {/* Main content part of the sidebar */}
      <div id="sidebar-main-content" className={`flex-1 flex flex-col min-h-0 ${!isOpen ? 'md:items-center' : ''}`}>
        
        {/* Top Header Logo Bar */}
        <div className={`p-4 border-b border-slate-800/60 flex items-center gap-2.5 overflow-hidden select-none`}>
          <div className="p-1.5 h-8 w-8 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center text-white flex-shrink-0 shadow-lg">
            <Sparkles className="h-4.5 w-4.5 animate-pulse" />
          </div>
          {isOpen && (
            <div className="font-bold text-sm text-white tracking-wide truncate">
              宠物医疗智能助手
            </div>
          )}
        </div>

        {/* Create new chat action button */}
        <div className="p-3">
          <button
            id="sidebar-new-chat-btn"
            onClick={onNewChat}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 bg-slate-800 hover:bg-slate-750 hover:text-white rounded-xl text-xs font-semibold text-indigo-300 hover:shadow-xs hover:shadow-indigo-500/10 active:scale-98 transition-all ${
              !isOpen ? 'md:justify-center md:px-0 md:h-10 md:w-10 md:rounded-full bg-slate-800 text-indigo-300' : ''
            }`}
            title="新建咨询"
          >
            <Plus className="h-5 w-5 flex-shrink-0" />
            {isOpen && <span>新建病历咨询</span>}
          </button>
        </div>

        {/* Scrollable list items section */}
        <div className="flex-1 overflow-y-auto px-2 space-y-4 py-2 custom-scrollbar">
          
          {/* Chat Sessions List group */}
          <div>
            {isOpen && (
              <div className="px-1.5 mb-2.5 select-none">
                <div className="px-2.5 py-2 bg-indigo-950/45 border border-indigo-800/40 rounded-xl text-[10px] uppercase tracking-wider font-extrabold text-indigo-300 truncate flex items-center justify-between gap-1.5">
                  <span className="truncate flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                    <span>{activePetObject ? `「${activePetObject.name}」的病例咨询` : '通用咨询历史'}</span>
                  </span>
                  <span className="text-[8px] bg-indigo-900/60 text-indigo-200 px-1.5 py-0.5 rounded-md font-bold">
                    {filteredChats.length} 条记录
                  </span>
                </div>
              </div>
            )}
            <div className="space-y-1">
              {filteredChats.length === 0 ? (
                isOpen && (
                  <p className="px-3 py-2 text-slate-500 text-[11px] italic">
                    暂无历史咨询日志
                  </p>
                )
              ) : (
                filteredChats.map((chat) => (
                  <div key={chat.id} className="relative group/chat w-full">
                    <button
                      id={`sidebar-chat-item-${chat.id}`}
                      onClick={() => onSelectChat(chat.id)}
                      className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs text-left transition-all ${
                        activeChatId === chat.id
                          ? 'bg-indigo-950/45 text-indigo-200 border-l-2 border-indigo-500 pr-10'
                          : 'hover:bg-slate-800/50 text-slate-400 hover:text-slate-200 border-l-2 border-transparent pr-10'
                      }`}
                    >
                      <MessageSquare className="h-4.5 w-4.5 flex-shrink-0 text-slate-500 group-hover:text-slate-300" />
                      {isOpen ? (
                        <span className="truncate flex-1 font-medium">{chat.title}</span>
                      ) : (
                        <span className="sr-only">{chat.title}</span>
                      )}
                    </button>

                    {/* Absolute delete button */}
                    {isOpen && (
                      <button
                        id={`sidebar-chat-delete-${chat.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          if (window.confirm(`确认要删除该段咨询历史记录吗？\n「${chat.title}」删除后将不可恢复。`)) {
                            onDeleteChat(chat.id);
                          }
                        }}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-rose-400 hover:bg-slate-800/60 rounded-lg opacity-0 group-hover/chat:opacity-100 transition-all cursor-pointer"
                        title="删除咨询记录"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Active Patient / Pets section */}
          <div>
            {isOpen && (
              <div className="flex items-center justify-between px-2 mb-1.5 select-none">
                <p className="text-[9px] uppercase tracking-wider font-extrabold text-slate-500">
                  爱宠患者健康档
                </p>
                <button
                  id="header-add-pet-btn"
                  onClick={onAddPetClick}
                  className="p-0.5 hover:bg-slate-800 rounded-full transition-colors text-indigo-400 hover:text-indigo-300"
                  title="添加宠物档案"
                >
                  <PlusCircle className="h-4.5 w-4.5" />
                </button>
              </div>
            )}
            
            <div className="space-y-1">
              {/* "All general" virtual pet toggler */}
              <button
                id="sidebar-pet-item-all"
                onClick={() => onSelectPet(null)}
                className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-xs text-left transition-all ${
                  activePetId === null
                    ? 'bg-slate-800 text-white font-medium shadow-xs'
                    : 'hover:bg-slate-800/30 text-slate-400 hover:text-slate-300'
                }`}
              >
                <div className="h-6 w-6 rounded-lg bg-indigo-900/40 border border-indigo-700/50 text-xs flex items-center justify-center flex-shrink-0">
                  🐾
                </div>
                {isOpen ? (
                  <div className="truncate flex-1">
                    <div className="font-semibold text-slate-200">全部/通用咨询</div>
                    <div className="text-[9px] text-slate-500">不限宠物特异环境</div>
                  </div>
                ) : (
                  <span className="sr-only">全部宠物</span>
                )}
              </button>

              {pets.map((p) => (
                <div key={p.id} className="relative group/pet w-full">
                  <button
                    id={`sidebar-pet-item-${p.id}`}
                    onClick={() => onSelectPet(p.id)}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-xs text-left transition-all ${
                      activePetId === p.id
                        ? 'bg-slate-800 text-white font-medium shadow-xs border-l-2 border-indigo-500 pr-10'
                        : 'hover:bg-slate-800/30 text-slate-400 hover:text-slate-300 pr-10'
                    }`}
                  >
                    <div className="h-6 w-6 rounded-lg bg-slate-800 border border-slate-700 text-xs flex items-center justify-center flex-shrink-0">
                      {getPetEmoji(p.type)}
                    </div>
                    {isOpen ? (
                      <div className="truncate flex-1">
                        <div className="font-semibold text-slate-200 flex items-center gap-1">
                          {p.name}
                          <span className="text-[9px] px-1 bg-slate-800 text-slate-400 rounded-sm font-normal">
                            {p.breed}
                          </span>
                        </div>
                        <div className="text-[9px] text-slate-500 truncate">
                          {p.ageYears > 0 ? `${p.ageYears}岁` : ''}{p.ageMonths > 0 ? `${p.ageMonths}个月` : ''} · {p.weight}kg
                        </div>
                      </div>
                    ) : (
                      <span className="sr-only">{p.name}</span>
                    )}
                  </button>

                  {/* Absolute delete button */}
                  {isOpen && (
                    <button
                      id={`sidebar-pet-delete-${p.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        if (window.confirm(`确认要删除爱宠「${p.name}」的健康档案吗？\n删除后历史诊疗将不再能快速回溯对应的生理指标。`)) {
                          onDeletePet(p.id);
                        }
                      }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-rose-400 hover:bg-slate-700/60 rounded-lg opacity-0 group-hover/pet:opacity-100 transition-all cursor-pointer"
                      title="删除档案"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              ))}

              {!isOpen && (
                <button
                  id="sidebar-add-pet-collapsed"
                  onClick={onAddPetClick}
                  className="w-10 h-10 mx-auto rounded-full mt-2 hover:bg-slate-800 border border-dashed border-slate-700 text-indigo-400 flex items-center justify-center transition-all"
                  title="添加宠物档案"
                >
                  <PlusCircle className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* User Account block footer */}
        <div className="p-3 border-t border-slate-800/60 relative">
          {isOpen ? (
            <div className="space-y-1">
              <button
                id="sidebar-user-toggle-menu"
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="w-full flex items-center justify-between p-2 hover:bg-slate-800/70 rounded-xl transition-all cursor-pointer text-left"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    id="sidebar-user-avatar"
                    src={user.avatarUrl}
                    alt={user.nickname}
                    referrerPolicy="no-referrer"
                    className="h-8.5 w-8.5 rounded-full object-cover border border-slate-700"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">{user.nickname}</div>
                    <div className="text-[10px] text-indigo-400 flex items-center gap-0.5">
                      <UserCheck className="h-3 w-3" />
                      <span>{user.id === 'user_guest' ? '快捷体验' : '健康主理人'}</span>
                    </div>
                  </div>
                </div>
                <ChevronUp className={`h-4 w-4 text-slate-500 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
              </button>

              {/* Collapsed User action menu lists */}
              {showUserMenu && (
                <div 
                  id="user-actions-pulldown"
                  className="absolute bottom-16 left-3 right-3 bg-slate-800 border border-slate-750 rounded-2xl p-1.5 shadow-xl z-50 flex flex-col gap-0.5 animate-fadeIn"
                >
                  <div className="px-2 py-1.5 text-[10px] text-slate-500 border-b border-slate-755/80 mb-1 font-semibold select-none">
                    绑定设备：{user.phoneNumber}
                  </div>
                  <button
                    id="user-settings-btn"
                    onClick={() => {
                      setShowUserMenu(false);
                      onSettingsClick();
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 text-xs text-indigo-300 hover:text-white hover:bg-slate-700/50 rounded-xl transition-all font-medium"
                  >
                    <Settings className="h-4.5 w-4.5" />
                    <span>设置与个人资料</span>
                  </button>
                  <button
                    id="user-logout-btn"
                    onClick={() => {
                      setShowUserMenu(false);
                      onLogout();
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 text-xs text-rose-400 hover:text-rose-300 hover:bg-rose-950/20 rounded-xl transition-all font-medium"
                  >
                    <LogOut className="h-4.5 w-4.5" />
                    <span>退出登录</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              id="sidebar-user-avatar-collapsed"
              onClick={onSettingsClick}
              className="h-10 w-10 mx-auto rounded-full block border border-slate-700 overflow-hidden cursor-pointer hover:ring-2 hover:ring-indigo-500 transition-all text-center"
              title="设置与资料"
            >
              <img
                src={user.avatarUrl}
                alt={user.nickname}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
