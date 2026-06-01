/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User } from '../types';
import { ShieldAlert, Stethoscope, Heart, ShieldCheck, CheckCircle2, Phone, KeyRound, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LoginScreenProps {
  onLoginSuccess: (user: User) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [loginMethod, setLoginMethod] = useState<'wechat' | 'phone'>('wechat');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [smsCode, setSmsCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCheckedTerms, setIsCheckedTerms] = useState(true);
  const [errorText, setErrorText] = useState('');

  const handleWechatLogin = () => {
    if (!isCheckedTerms) {
      setErrorText('请先阅读并勾选用户协议与隐私政策');
      return;
    }
    setErrorText('');
    setIsLoading(true);
    
    // Simulate high-fidelity WeChat OAuth connection
    setTimeout(() => {
      const mockUser: User = {
        id: 'user_u1298',
        nickname: '萌宠守护者_El',
        phoneNumber: '138****9912',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      };
      setIsLoading(false);
      onLoginSuccess(mockUser);
    }, 1500);
  };

  const handlePhoneLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isCheckedTerms) {
      setErrorText('请先阅读并勾选用户协议与隐私政策');
      return;
    }
    if (!phoneNumber || phoneNumber.length < 11) {
      setErrorText('请输入正确的11位手机号码');
      return;
    }
    if (!smsCode || smsCode.length < 4) {
      setErrorText('请输入正确的短信验证码');
      return;
    }

    setErrorText('');
    setIsLoading(true);

    setTimeout(() => {
      const mockUser: User = {
        id: 'user_' + Math.random().toString(36).substr(2, 5),
        nickname: '手机用户_' + phoneNumber.slice(-4),
        phoneNumber: phoneNumber.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2'),
        avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      };
      setIsLoading(false);
      onLoginSuccess(mockUser);
    }, 1200);
  };

  const handleGuestLogin = () => {
    setErrorText('');
    setIsLoading(true);
    setTimeout(() => {
      onLoginSuccess({
        id: 'user_guest',
        nickname: '访客体验官',
        phoneNumber: '暂无绑定',
        avatarUrl: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&q=80&w=200',
      });
      setIsLoading(false);
    }, 800);
  };

  return (
    <div id="login-screen-root" className="min-h-screen bg-slate-50 flex flex-col justify-between items-center px-6 py-8 font-sans relative overflow-hidden">
      {/* Decorative Ornaments (Mimicking standard Gemini radial ambient glow) */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 pointer-events-none" />
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-60 pointer-events-none" />

      {/* Top Header Section */}
      <div className="w-full max-w-md flex flex-col items-center mt-12 text-center select-none">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative inline-flex items-center justify-center p-3.5 bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 rounded-3xl shadow-xl shadow-indigo-100 mb-5"
        >
          <Stethoscope className="h-9 w-9 text-white" />
          <Heart className="h-4.5 w-4.5 text-white absolute bottom-2 right-2 animate-pulse" />
        </motion.div>
        
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-2xl font-bold bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 bg-clip-text text-transparent tracking-tight"
        >
          宠物医疗智能助手
        </motion.h1>
        
        <motion.p 
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-xs text-slate-500 mt-2 max-w-[280px]"
        >
          基于智能大语言模型，提供 24 小时即时、科学的宠物疾病分析与照料咨询
        </motion.p>
      </div>

      {/* Authentication Card Section */}
      <motion.div 
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="w-full max-w-md bg-white rounded-3xl p-6 shadow-xl shadow-slate-100/80 border border-slate-100 z-10 my-8"
      >
        {/* Toggle Login Method Interface */}
        <div className="flex bg-slate-100 p-1 rounded-2xl mb-6 select-none">
          <button
            id="toggle-wechat-btn"
            type="button"
            className={`flex-1 py-2.5 text-xs font-semibold rounded-xl transition-all duration-300 ${
              loginMethod === 'wechat'
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
            onClick={() => setLoginMethod('wechat')}
          >
            微信快捷登录
          </button>
          <button
            id="toggle-phone-btn"
            type="button"
            className={`flex-1 py-2.5 text-xs font-semibold rounded-xl transition-all duration-300 ${
              loginMethod === 'phone'
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
            onClick={() => setLoginMethod('phone')}
          >
            手机短信登录
          </button>
        </div>

        {/* Display Error Prompt */}
        <AnimatePresence mode="wait">
          {errorText && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mb-4 p-3 bg-rose-50 text-rose-600 rounded-xl flex items-center gap-2.5 text-xs"
            >
              <ShieldAlert className="h-4.5 w-4.5 flex-shrink-0" />
              <span>{errorText}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Login Body Content */}
        {loginMethod === 'wechat' ? (
          <div className="flex flex-col items-center py-4">
            <div className="mb-6 relative">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center border border-emerald-100">
                <svg className="w-9 h-9 fill-current" viewBox="0 0 24 24">
                  <path d="M8.5,13.5 C8.22385763,13.5 8,13.2761424 8,13 C8,12.7238576 8.22385763,12.5 8.5,12.5 C8.77614237,12.5 9,13.2761424 9,13 C9,13.2761424 8.77614237,13.5 8.5,13.5 Z M10.5,13.5 C10.2238576,13.5 10,13.2761424 10,13 C10,12.7238576 10.2238576,12.5 10.5,12.5 C10.7761424,12.5 11,13.2761424 11,13 C11,13.2761424 10.7761424,13.5 10.5,13.5 Z" opacity=".1"/>
                  <path d="M15.5 10.5c.28 0 .5-.22.5-.5s-.22-.5-.5-.5-.5.22-.5.5.22.5.5.5zm1.5 0c.28 0 .5-.22.5-.5s-.22-.5-.5-.5-.5.22-.5.5.22.5.5.5zm1 1.7c0-2.32-2.46-4.2-5.5-4.2-3.04 0-5.5 1.88-5.5 4.2 0 1.25.72 2.38 1.84 3.11l-.46 1.38c-.05.15.06.31.22.31h.06l1.79-.89c.64.19 1.32.29 2.05.29 3.04 0 5.5-1.88 5.5-4.2zm-5.5 3c-.56 0-1.12-.07-1.63-.2l-.18-.04-1.07.53.28-.82-.09-.11C9.66 14 9 13.01 9 11.9c0-1.88 1.95-3.4 4-3.4s4 1.52 4 3.4c0 1.88-1.95 3.4-4 3.4zm7.5-6.2c0-1.74-1.57-3.15-3.5-3.15-1 0-1.91.38-2.58 1 .84.45 1.54 1.1 2.03 1.87 1.51.21 2.67 1.25 2.67 2.48 0 .43-.15.83-.41 1.19l.1 1.05h.05l1.34.67-.34-1.03c.84-.55 1.34-1.4 1.34-2.34l-.7-.47zm-11 1.2c.28 0 .5-.22.5-.5s-.22-.5-.5-.5-.5.22-.5.5.22.5.5.5zm1.5 0c.28 0 .5-.22.5-.5s-.22-.5-.5-.5-.5.22-.5.5.22.5.5.5z"/>
                </svg>
              </div>
              <Sparkles className="h-5 w-5 text-indigo-500 absolute -top-1 -right-1 animate-bounce" />
            </div>

            <p className="text-xs text-slate-500 mb-6 text-center max-w-[240px]">
              推荐微信探访，可以实现宠物档案云端自动关联，获取提醒更快捷。
            </p>

            <button
              id="wechat-login-execute"
              onClick={handleWechatLogin}
              disabled={isLoading}
              className={`w-full py-3.5 px-4 text-sm rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium hover:brightness-110 shadow-lg shadow-indigo-100 active:scale-[0.98] transition-all flex items-center justify-center gap-2 ${
                isLoading ? 'opacity-85 pointer-events-none' : ''
              }`}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>验证微信账户安全...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12c0 6.627-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0s12 5.373 12 12zm-12.5 1.1c.36 0 .65-.29.65-.65s-.29-.65-.65-.65c-.36 0-.65.29-.65.65s.29.65.65.65zm2 0c.36 0 .65-.29.65-.65s-.29-.65-.65-.65c-.36 0-.65.29-.65.65s.29.65.65.65zm1.332-2.261c0-1.74-1.847-3.15-4.125-3.15-2.279 0-4.125 1.41-4.125 3.15 0 .94.54 1.785 1.38 2.332L6.67 14.5c-.037.112.045.233.165.233H6.9l1.343-.668c.48.143.99.218 1.537.218 2.278 0 4.125-1.41 4.125-3.15zm5.625-1.5c0-1.305-1.18-2.363-2.625-2.363-.75 0-1.433.285-1.935.75c.63.338 1.155.825 1.522 1.403 1.133.157 2.003.938 2.003 1.86 0 .323-.112.623-.308.893l.075.787h.038l1.005.503-.255-.773c.63-.412 1.005-1.05 1.005-1.755l-.525-.3zM15 12c.21 0 .375-.165.375-.375s-.165-.375-.375-.375-.375.165-.375.375.165.375.375.375zm1.125 0c.21 0 .375-.165.375-.375S16.335 11.25 16.125 11.25s-.375.165-.375.375.165.375.375.375z"/>
                  </svg>
                  <span>微信快捷一键登录</span>
                </>
              )}
            </button>
          </div>
        ) : (
          <form onSubmit={handlePhoneLogin} className="space-y-4 py-2">
            <div className="relative">
              <span className="absolute left-4 top-3.5 text-slate-400">
                <Phone className="h-4.5 w-4.5" />
              </span>
              <input
                id="phone-input"
                type="tel"
                placeholder="请输入手机号码"
                maxLength={11}
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                required
              />
            </div>

            <div className="flex gap-2">
              <div className="relative flex-1">
                <span className="absolute left-4 top-3.5 text-slate-400">
                  <KeyRound className="h-4.5 w-4.5" />
                </span>
                <input
                  id="sms-code-input"
                  type="text"
                  placeholder="验证码"
                  maxLength={6}
                  value={smsCode}
                  onChange={(e) => setSmsCode(e.target.value.replace(/\D/g, ''))}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                  required
                />
              </div>
              <button
                id="get-sms-code-btn"
                type="button"
                className="px-4 py-3 text-xs bg-slate-100 hover:bg-slate-200 text-indigo-700 font-semibold rounded-xl active:scale-95 transition-all flex-shrink-0"
              >
                获取验证码
              </button>
            </div>

            <button
              id="phone-login-submit"
              type="submit"
              disabled={isLoading}
              className={`w-full py-3.5 px-4 text-sm rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium hover:brightness-110 active:scale-[0.98] shadow-lg shadow-indigo-100 transition-all flex items-center justify-center gap-2 ${
                isLoading ? 'opacity-85 pointer-events-none' : ''
              }`}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>验证安全代码...</span>
                </>
              ) : (
                '登录 / 注册'
              )}
            </button>
          </form>
        )}

        {/* Guest mode entrance */}
        <div className="relative flex py-2.5 items-center select-none">
          <div className="flex-grow border-t border-slate-100"></div>
          <span className="flex-shrink mx-3 text-[10px] text-slate-400 font-normal">或</span>
          <div className="flex-grow border-t border-slate-100"></div>
        </div>

        <button
          id="guest-login-btn"
          type="button"
          onClick={handleGuestLogin}
          className="w-full py-3 bg-slate-50 hover:bg-indigo-50/40 text-slate-600 hover:text-indigo-700 text-xs font-semibold rounded-2xl transition-all flex items-center justify-center gap-1.5"
        >
          <span>免登录、快速体验</span>
        </button>

        {/* User Agreement Agreement */}
        <div className="flex items-start gap-2.5 mt-6 pt-4 border-t border-slate-50">
          <input
            id="agreement-checkbox"
            type="checkbox"
            checked={isCheckedTerms}
            onChange={(e) => setIsCheckedTerms(e.target.checked)}
            className="w-3.5 h-3.5 mt-0.5 rounded text-indigo-600 focus:ring-indigo-500 border-slate-200"
          />
          <p className="text-[10px] leading-relaxed text-slate-400 select-none">
            已阅读并签署宠物健康守护<span className="text-indigo-600 font-medium cursor-pointer">《用户协议条款》</span>、<span className="text-indigo-600 font-medium cursor-pointer">《隐私政策声明》</span>。智能诊疗内容属于医学推荐，若病情恶化请优先就近就诊。
          </p>
        </div>
      </motion.div>

      {/* Footer Branding Info */}
      <div className="w-full text-center mt-6 select-none flex flex-col items-center gap-1">
        <div className="flex items-center gap-1 text-[10px] text-indigo-400 font-semibold bg-indigo-50/50 px-2.5 py-1 rounded-full">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>国家执业兽医体系认证及大数据专家团队支持</span>
        </div>
        <p className="text-[10px] text-slate-400/90 mt-2">
          © 2026 宠物守护智能医疗实验室 版权所有
        </p>
      </div>
    </div>
  );
}
