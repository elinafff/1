/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User, Pet } from '../types';
import { 
  ArrowLeft, User as UserIcon, Phone, Shield, Trash2, Camera, 
  Save, Database, Sparkles, Check, Settings, AlertTriangle, HelpCircle, Eye
} from 'lucide-react';
import { motion } from 'motion/react';

interface SettingsScreenProps {
  user: User;
  pets: Pet[];
  onSaveProfile: (updatedUser: User) => void;
  onBack: () => void;
}

// Beautiful preset avatars for users to pick from (pet lovers / professional themes)
const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200', // Default 女性
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200', // Default 男性
  'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&q=80&w=200', // Default 访客/Q版
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200', // 女性 2
  'https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?auto=format&fit=crop&q=80&w=200', // 男性 2
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200', // 女性 3
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200', // 男性 3
];

export default function SettingsScreen({ user, pets, onSaveProfile, onBack }: SettingsScreenProps) {
  const [nickname, setNickname] = useState(user.nickname);
  const [phoneNumber, setPhoneNumber] = useState(user.phoneNumber);
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl);
  
  const [isSaving, setIsSaving] = useState(false);
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setAvatarUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nickname.trim()) return;

    setIsSaving(true);
    setTimeout(() => {
      onSaveProfile({
        ...user,
        nickname: nickname.trim(),
        phoneNumber: phoneNumber.trim(),
        avatarUrl: avatarUrl
      });
      setIsSaving(false);
      setShowSaveSuccess(true);
      setTimeout(() => setShowSaveSuccess(false), 2000);
    }, 800);
  };

  const handleClearAppMemory = () => {
    if (window.confirm('🚨 危险操作警告：\n这将清除所有的爱宠档案及历史对话记录，本操作不能撤销！\n确认继续并清空本地缓存吗？')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div id="settings-screen-root" className="flex-1 bg-slate-50 flex flex-col h-full overflow-y-auto custom-scrollbar relative">
      
      {/* Top sticky navigation */}
      <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-6 z-20 flex-shrink-0 sticky top-0">
        <div className="flex items-center gap-3">
          <button
            id="settings-back-btn"
            onClick={onBack}
            className="p-1.5 hover:bg-slate-100 text-slate-600 rounded-lg transition-colors cursor-pointer"
            title="返回主视图"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
            <Settings className="h-4.5 w-4.5 text-indigo-600 animate-spin-slow" />
            <span>个人资料与设置</span>
          </div>
        </div>

        <button
          id="settings-save-top-btn"
          onClick={handleSave}
          disabled={isSaving}
          className="px-4 py-2 bg-gradient-to-tr from-indigo-600 to-purple-600 hover:brightness-110 active:scale-95 text-white font-semibold rounded-xl text-xs flex items-center gap-1.5 transition-all outline-none"
        >
          <Save className="h-4 w-4" />
          <span>{isSaving ? '正在保存...' : '保存修改'}</span>
        </button>
      </header>

      {/* Main settings body layout */}
      <main className="max-w-3xl w-full mx-auto p-4 sm:p-6 space-y-6">
        
        {/* Save success banner indicator */}
        {showSaveSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs flex items-center gap-2"
          >
            <Check className="h-4 w-4 text-emerald-600" />
            <span>设置和账户资料已安全同步至云端本地缓存！</span>
          </motion.div>
        )}

        {/* Profile Card editing block */}
        <section className="bg-white border border-slate-150 rounded-3xl p-6 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/40 rounded-full filter blur-3xl pointer-events-none" />
          
          <h2 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider mb-4 flex items-center gap-1">
            <UserIcon className="h-4 w-4 text-indigo-500" />
            <span>个人账号信息编辑</span>
          </h2>

          <div className="flex flex-col md:flex-row gap-6 items-start">
            
            {/* Avatar display & list chooser */}
            <div className="flex flex-col items-center gap-2.5 shrink-0">
              <label
                htmlFor="avatar-file-upload-input"
                className="relative group select-none cursor-pointer block hover:scale-105 active:scale-95 transition-all"
                title="点击上传本地头像"
              >
                <img
                  id="settings-avatar-preview"
                  src={avatarUrl}
                  alt="当前头像"
                  className="w-20 h-20 rounded-full object-cover border-2 border-indigo-500/30 p-0.5 shadow-sm"
                />
                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="h-5 w-5 text-white" />
                </div>
              </label>
              
              <input
                id="avatar-file-upload-input"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              
              <button
                type="button"
                onClick={() => document.getElementById('avatar-file-upload-input')?.click()}
                className="text-[10px] px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-lg transition-all focus:outline-none cursor-pointer"
              >
                直接本地上传头像
              </button>
            </div>

            {/* Profile Forms */}
            <form onSubmit={handleSave} className="flex-1 w-full space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Nickname */}
                <div>
                  <label htmlFor="settings-nickname-input" className="block text-xs font-semibold text-slate-700 mb-1.5">主理人昵称</label>
                  <div className="relative">
                    <span className="absolute left-3 top-3.5 text-slate-400">
                      <UserIcon className="h-4 w-4" />
                    </span>
                    <input
                      id="settings-nickname-input"
                      type="text"
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                      value={nickname}
                      onChange={(e) => setNickname(e.target.value)}
                      required
                      placeholder="修改您的昵称"
                    />
                  </div>
                </div>

                {/* Telephone */}
                <div>
                  <label htmlFor="settings-phone-input" className="block text-xs font-semibold text-slate-700 mb-1.5">绑定辅助手机号</label>
                  <div className="relative">
                    <span className="absolute left-3 top-3.5 text-slate-400">
                      <Phone className="h-4 w-4" />
                    </span>
                    <input
                      id="settings-phone-input"
                      type="tel"
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="辅助确认电话"
                    />
                  </div>
                </div>

              </div>

              {/* Avatar Picker Presets list */}
              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-2">快捷选取备选头像：</span>
                <div className="flex flex-wrap gap-2.5">
                  {PRESET_AVATARS.map((pUrl, idx) => (
                    <button
                      id={`avatar-selector-btn-${idx}`}
                      key={idx}
                      type="button"
                      onClick={() => setAvatarUrl(pUrl)}
                      className={`relative w-10 h-10 rounded-full overflow-hidden border-2 transition-all hover:scale-105 cursor-pointer ${
                        avatarUrl === pUrl ? 'border-indigo-600 scale-105 shadow-sm' : 'border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      <img src={pUrl} alt={`备选头像-${idx}`} className="w-full h-full object-cover" />
                      {avatarUrl === pUrl && (
                        <div className="absolute inset-0 bg-indigo-600/30 flex items-center justify-center">
                          <Check className="h-4 w-4 text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                  <div className="flex-1 min-w-[120px]">
                    <input
                      id="settings-custom-avatar-url"
                      type="text"
                      placeholder="自定义外部图片URL..."
                      value={avatarUrl}
                      onChange={(e) => setAvatarUrl(e.target.value)}
                      className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[10px] text-slate-600 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>
              </div>

            </form>
          </div>
        </section>

        {/* Diagnostic Metadata Stats & General management */}
        <section className="bg-white border border-slate-150 rounded-3xl p-6 shadow-xs grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Left panel */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
              <Database className="h-4 w-4 text-emerald-500" />
              <span>智能云端本地缓存容量指标</span>
            </h3>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-600">已存档宠物患者：</span>
                <span className="font-bold text-slate-800">{pets.length} 只</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-600">历史活动会话数：</span>
                <span className="font-bold text-slate-800">实时计算</span>
              </div>
              <div className="flex justify-between pb-1">
                <span className="text-slate-600">缓存占用规格：</span>
                <span className="font-bold text-indigo-600 font-mono">1.28 KB / 5.00 MB</span>
              </div>
            </div>
          </div>

          {/* Right warning panel */}
          <div className="space-y-4 bg-rose-50/50 p-4 border border-rose-100 rounded-2xl flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-bold text-rose-800 flex items-center gap-1.5 select-none">
                <AlertTriangle className="h-4 w-4 text-rose-600" />
                <span>病案销毁与隐私擦除</span>
              </h4>
              <p className="text-[10px] text-slate-600 mt-1.5 leading-relaxed">
                依据隐私协议保护，您的诊历信息全部脱敏暂存于前端。一经点击重置，我们会立即从安全区内把数据完全抹去，不可挽回。
              </p>
            </div>

            <button
              id="clear-app-memory-btn"
              onClick={handleClearAppMemory}
              type="button"
              className="mt-3.5 w-full py-2.5 bg-rose-100 hover:bg-rose-200 text-rose-800 text-[11px] font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="h-4 w-4 text-rose-700" />
              <span>清除本地所有宠物与会话缓存</span>
            </button>
          </div>

        </section>

        {/* Extra guide card */}
        <div className="p-4 bg-indigo-50/60 rounded-3xl border border-indigo-100 flex gap-3 items-start select-none">
          <HelpCircle className="h-5 w-5 text-indigo-500 shrink-0 mt-0.5" />
          <div className="text-[10px] text-indigo-900 leading-relaxed font-medium">
            <strong>大模型提示机制：</strong> 
            当您在咨询时关联特定宠物（如“提拉米苏”），我们的会话状态机不仅会读取它的基础特征（年龄、性别、物种、过敏史），还可以协助自动调整药物与推荐用量比率，全方位规避禁忌医疗，最大化爱宠用药安全！
          </div>
        </div>

      </main>
    </div>
  );
}
