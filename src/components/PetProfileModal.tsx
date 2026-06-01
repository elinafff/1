/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Pet } from '../types';
import { X, Sparkles, AlertCircle, HeartCrack } from 'lucide-react';
import { motion } from 'motion/react';

interface PetProfileModalProps {
  onClose: () => void;
  onSave: (pet: Pet) => void;
  initialPet?: Pet;
}

export default function PetProfileModal({ onClose, onSave, initialPet }: PetProfileModalProps) {
  const [name, setName] = useState(initialPet?.name || '');
  const [type, setType] = useState<Pet['type']>(initialPet?.type || 'dog');
  const [breed, setBreed] = useState(initialPet?.breed || '');
  const [ageYears, setAgeYears] = useState(initialPet?.ageYears !== undefined ? initialPet.ageYears : 1);
  const [ageMonths, setAgeMonths] = useState(initialPet?.ageMonths !== undefined ? initialPet.ageMonths : 0);
  const [weight, setWeight] = useState(initialPet?.weight !== undefined ? initialPet.weight : 4.5);
  const [gender, setGender] = useState<Pet['gender']>(initialPet?.gender || 'male');
  const [allergies, setAllergies] = useState(initialPet?.allergies || '');

  const [errors, setErrors] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrors('请输入爱宠名字');
      return;
    }
    if (!breed.trim()) {
      setErrors('请输入爱宠物品种（如：金毛、英短等）');
      return;
    }
    if (ageYears < 0 || ageMonths < 0) {
      setErrors('年龄不可为负数');
      return;
    }
    if (weight <= 0) {
      setErrors('体重必须大于 0');
      return;
    }

    const savedPet: Pet = {
      id: initialPet?.id || 'pet_' + Math.random().toString(36).substr(2, 5),
      name: name.trim(),
      type,
      breed: breed.trim(),
      ageYears: Number(ageYears),
      ageMonths: Number(ageMonths),
      weight: Number(weight),
      gender,
      allergies: allergies.trim() || undefined,
    };

    onSave(savedPet);
  };

  return (
    <div id="pet-profile-modal-root" className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl relative border border-slate-100"
      >
        {/* Banner with sparkling vector decorations */}
        <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 px-6 py-5 text-white flex justify-between items-center relative">
          <div className="absolute top-0 right-12 w-28 h-28 bg-white/5 rounded-full filter blur-xl" />
          <div className="flex items-center gap-2.5">
            <span className="p-1.5 bg-white/10 rounded-lg">
              <Sparkles className="h-4.5 w-4.5 text-indigo-200" />
            </span>
            <div>
              <h3 className="text-base font-bold text-white">
                {initialPet ? '管理爱宠病历档案' : '录入爱宠健康档案'}
              </h3>
              <p className="text-[10px] text-indigo-200">
                提供精准细致的身体指标，智能回复会进行高精准匹配。
              </p>
            </div>
          </div>
          <button
            id="close-modal-btn"
            onClick={onClose}
            className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Form content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {errors && (
            <div className="p-3 bg-red-50 text-red-600 rounded-xl text-xs flex items-center gap-2">
              <AlertCircle className="h-4.5 w-4.5" />
              <span>{errors}</span>
            </div>
          )}

          {/* Species choice tags */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">爱宠种类 *</label>
            <div className="grid grid-cols-5 gap-2">
              {[
                { id: 'dog', label: '狗狗', emoji: '🐶' },
                { id: 'cat', label: '猫咪', emoji: '🐱' },
                { id: 'bird', label: '鸟类', emoji: '🐦' },
                { id: 'hamster', label: '仓鼠/小宠', emoji: '🐹' },
                { id: 'other', label: '其他', emoji: '🦎' },
              ].map((item) => (
                <button
                  id={`species-btn-${item.id}`}
                  key={item.id}
                  type="button"
                  onClick={() => setType(item.id as Pet['type'])}
                  className={`py-2 px-1 rounded-xl text-center border text-xs font-semibold transition-all flex flex-col items-center justify-center gap-1 ${
                    type === item.id
                      ? 'border-indigo-600 bg-indigo-50/50 text-indigo-800 shadow-xs'
                      : 'border-slate-200 hover:border-slate-400 text-slate-600 bg-slate-50'
                  }`}
                >
                  <span className="text-lg">{item.emoji}</span>
                  <span className="text-[10px]">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Pet Name input */}
            <div>
              <label htmlFor="pet-name-input" className="block text-xs font-semibold text-slate-700 mb-1.5">爱宠昵称 *</label>
              <input
                id="pet-name-input"
                type="text"
                placeholder="例如：提拉米苏"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all text-slate-800"
                required
              />
            </div>

            {/* Pet Breed input */}
            <div>
              <label htmlFor="pet-breed-input" className="block text-xs font-semibold text-slate-700 mb-1.5">宠物品种 *</label>
              <input
                id="pet-breed-input"
                type="text"
                placeholder="例如：拉布拉多 / 渐层"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all text-slate-800"
                required
              />
            </div>
          </div>

          {/* Age selection fields */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">爱宠物年龄 *</label>
              <div className="flex gap-2 items-center">
                <input
                  id="pet-age-years-input"
                  type="number"
                  min="0"
                  max="35"
                  value={ageYears}
                  onChange={(e) => setAgeYears(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 text-center focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                  required
                />
                <span className="text-xs text-slate-500 font-medium">岁</span>
                <input
                  id="pet-age-months-input"
                  type="number"
                  min="0"
                  max="11"
                  value={ageMonths}
                  onChange={(e) => setAgeMonths(Math.min(11, Math.max(0, parseInt(e.target.value) || 0)))}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 text-center focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                  required
                />
                <span className="text-xs text-slate-500 font-medium">个月</span>
              </div>
            </div>

            {/* Weight selection fields */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">体重 *</label>
              <div className="flex gap-2 items-center">
                <input
                  id="pet-weight-input"
                  type="number"
                  step="0.1"
                  min="0.1"
                  max="120"
                  value={weight}
                  onChange={(e) => setWeight(Math.max(0.1, parseFloat(e.target.value) || 0.1))}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 text-center focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                  required
                />
                <span className="text-xs text-slate-500 font-medium">kg (公斤)</span>
              </div>
            </div>
          </div>

          {/* Gender choices */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">性别与绝育状态 *</label>
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'male', label: '小男生 (整健)' },
                { id: 'female', label: '小女生 (整健)' },
                { id: 'neutered-male', label: '已公猫/犬绝育' },
                { id: 'spayed-female', label: '已母猫/犬绝育' },
              ].map((item) => (
                <button
                  id={`gender-btn-${item.id}`}
                  key={item.id}
                  type="button"
                  onClick={() => setGender(item.id as Pet['gender'])}
                  className={`py-2 px-1 rounded-xl text-center border text-[10px] font-semibold transition-all ${
                    gender === item.id
                      ? 'border-indigo-600 bg-indigo-50/50 text-indigo-800'
                      : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Allergies / Medical notes */}
          <div>
            <div className="flex items-center gap-1.5 mb-1.5">
              <label htmlFor="pet-allergies-input" className="text-xs font-semibold text-slate-700">已知过敏史 / 既往遗传病（选填）</label>
              <HeartCrack className="h-3.5 w-3.5 text-pink-400" />
            </div>
            <textarea
              id="pet-allergies-input"
              rows={2}
              placeholder="例如：对牛肉和深海鱼过敏、对青霉素过敏、或患有先天性心脏病、髋关节发育不良等。"
              value={allergies}
              onChange={(e) => setAllergies(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all text-slate-800 resize-none"
            />
          </div>

          {/* Actions footer buttons */}
          <div className="pt-4 flex gap-3 border-t border-slate-100">
            <button
              id="cancel-pet-modal-btn"
              type="button"
              onClick={onClose}
              className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold rounded-xl active:scale-95 transition-all text-center"
            >
              取消
            </button>
            <button
              id="submit-pet-modal-btn"
              type="submit"
              className="flex-1 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:brightness-110 text-white text-xs font-semibold rounded-xl active:scale-95 shadow-sm transition-all text-center"
            >
              保存档案
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
