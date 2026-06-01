/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { User, Pet, ChatSession, Message } from './types';
import LoginScreen from './components/LoginScreen';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import SettingsScreen from './components/SettingsScreen';
import PetProfileModal from './components/PetProfileModal';
import { AnimatePresence } from 'motion/react';

const LOCAL_STORAGE_KEY_USER = 'pet_ai_user';
const LOCAL_STORAGE_KEY_PETS = 'pet_ai_pets';
const LOCAL_STORAGE_KEY_CHATS = 'pet_ai_chats';
const LOCAL_STORAGE_KEY_ACTIVE_CHAT = 'pet_ai_active_chat_id';
const LOCAL_STORAGE_KEY_ACTIVE_PET = 'pet_ai_active_pet_id';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [pets, setPets] = useState<Pet[]>([]);
  const [chats, setChats] = useState<ChatSession[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [activePetId, setActivePetId] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<'chat' | 'settings'>('chat');
  
  // Side drawer visual visibility
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showPetModal, setShowPetModal] = useState(false);
  const [editingPet, setEditingPet] = useState<Pet | undefined>(undefined);

  // Initialize data on mounting
  useEffect(() => {
    // 1. Sync User info
    const cachedUser = localStorage.getItem(LOCAL_STORAGE_KEY_USER);
    if (cachedUser) {
      try {
        setUser(JSON.parse(cachedUser));
      } catch (e) {
        localStorage.removeItem(LOCAL_STORAGE_KEY_USER);
      }
    }

    // 2. Sync Pets list
    const cachedPets = localStorage.getItem(LOCAL_STORAGE_KEY_PETS);
    if (cachedPets) {
      try {
        setPets(JSON.parse(cachedPets));
      } catch (e) {
        // Clean default fallback
        setDefaultPets();
      }
    } else {
      setDefaultPets();
    }

    // 3. Sync Chats sessions list
    const cachedChats = localStorage.getItem(LOCAL_STORAGE_KEY_CHATS);
    const cachedActiveChatId = localStorage.getItem(LOCAL_STORAGE_KEY_ACTIVE_CHAT);
    if (cachedChats) {
      try {
        const parsedChats = JSON.parse(cachedChats);
        setChats(parsedChats);
        if (cachedActiveChatId && parsedChats.some((c: ChatSession) => c.id === cachedActiveChatId)) {
          setActiveChatId(cachedActiveChatId);
        } else if (parsedChats.length > 0) {
          setActiveChatId(parsedChats[0].id);
        }
      } catch (e) {
        setDefaultChats();
      }
    } else {
      setDefaultChats();
    }

    // 4. Sync Active patient Pet ID
    const cachedActivePetId = localStorage.getItem(LOCAL_STORAGE_KEY_ACTIVE_PET);
    if (cachedActivePetId) {
      setActivePetId(cachedActivePetId === 'null' ? null : cachedActivePetId);
    }

    // Adjust sidebar based on screensize
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  }, []);

  const setDefaultPets = () => {
    const fallbackPets: Pet[] = [
      {
        id: 'pet_default_1',
        name: '提拉米苏',
        type: 'cat',
        breed: '英国短毛猫',
        ageYears: 2,
        ageMonths: 4,
        weight: 5.2,
        gender: 'neutered-male',
        allergies: '对深海鱼类干预稍微过敏'
      },
      {
        id: 'pet_default_2',
        name: '可可',
        type: 'dog',
        breed: '金毛寻回犬',
        ageYears: 1,
        ageMonths: 8,
        weight: 24.5,
        gender: 'male',
      }
    ];
    setPets(fallbackPets);
    localStorage.setItem(LOCAL_STORAGE_KEY_PETS, JSON.stringify(fallbackPets));
  };

  const setDefaultChats = () => {
    const fallbackChats: ChatSession[] = [
      {
        id: 'chat_default_1',
        title: '🐱 提拉米苏挠耳消炎咨询',
        petId: 'pet_default_1',
        createdAt: new Date().toLocaleString(),
        messages: [
          {
            id: 'm1',
            sender: 'user',
            content: '我的猫咪提拉米苏这两天频繁抓右侧耳朵，里面有黑褐色的脏东，像泥土一样，皮肤摸上去有些发热红肿，该怎么处理呀？',
            timestamp: '5/25 20:00'
          },
          {
            id: 'm2',
            sender: 'ai',
            content: '已成功匹配提拉米苏的生理数据。根据您描述的“耳朵有黑褐色泥土样脏东西且频繁抓挠”，这在临床医学极有可能是耳痒螨感染（俗称耳螨）或真菌和细菌混合性外耳道炎。以下是为您量身定制的诊断对策指南：',
            timestamp: '5/25 20:01',
            medicalData: {
              symptomSeverity: 'warning',
              triageRecommendation: '⚠️ 留观咨询 (建议尽快使用耳道分泌物化验排查，本病传染性极强，若有同住宠物请隔离)',
              possibleCauses: [
                '耳痒螨（Otodectes cynotis）寄生繁衍引起的变态反应',
                '马拉色菌（真菌性）继发耳道炎',
                '洗澡时耳道进水潮湿引发的脓皮细菌局限性感染'
              ],
              careSteps: [
                '**佩戴伊丽莎白圈（头套）防止二次抓伤**：挠痒会导致耳朵外侧破溃流血，甚至引发耳血肿（必须手术治），必须立即配戴伊丽莎白圈。',
                '**温和洗耳**：使用宠物专用洗耳液（如维克、耳肤灵），滴入耳道 3-5 滴，轻揉耳廓根部 15 秒，放手让猫咪自行甩出，再用干净无菌棉签轻拭去外耳廓赃物，切记不要强行深戳。',
                '**抗寄生虫与消炎敷药**：擦干后外涂“耳肤灵”或滴用“大宠爱”进行除螨和联合止痒消炎处理。',
                '**多宠家庭强制物理隔离**：耳螨可在猫狗之间飞速传播，必须把提拉米苏与可可单独隔离居住并彻底给生活器具消毒。'
              ]
            }
          }
        ]
      }
    ];
    setChats(fallbackChats);
    setActiveChatId('chat_default_1');
    localStorage.setItem(LOCAL_STORAGE_KEY_CHATS, JSON.stringify(fallbackChats));
    localStorage.setItem(LOCAL_STORAGE_KEY_ACTIVE_CHAT, 'chat_default_1');
  };

  // Login handler
  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    localStorage.setItem(LOCAL_STORAGE_KEY_USER, JSON.stringify(loggedInUser));
  };

  // Logout handler
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem(LOCAL_STORAGE_KEY_USER);
  };

  // Adding/Editing pet profile handler
  const handleSavePet = (savedPet: Pet) => {
    let updatedPets: Pet[];
    const exists = pets.some(p => p.id === savedPet.id);
    if (exists) {
      updatedPets = pets.map(p => p.id === savedPet.id ? savedPet : p);
    } else {
      updatedPets = [...pets, savedPet];
    }
    setPets(updatedPets);
    localStorage.setItem(LOCAL_STORAGE_KEY_PETS, JSON.stringify(updatedPets));
    
    // Auto-select newly created pet
    setActivePetId(savedPet.id);
    localStorage.setItem(LOCAL_STORAGE_KEY_ACTIVE_PET, savedPet.id);
    
    setShowPetModal(false);
    setEditingPet(undefined);
  };

  const handleDeletePet = (petId: string) => {
    const updatedPets = pets.filter(p => p.id !== petId);
    setPets(updatedPets);
    localStorage.setItem(LOCAL_STORAGE_KEY_PETS, JSON.stringify(updatedPets));
    
    // If we deleted the active pet, reset selection to General/null
    if (activePetId === petId) {
      setActivePetId(null);
      localStorage.setItem(LOCAL_STORAGE_KEY_ACTIVE_PET, 'null');
    }
  };

  const handleDeleteChat = (chatId: string) => {
    const updatedChats = chats.filter(c => c.id !== chatId);
    setChats(updatedChats);
    localStorage.setItem(LOCAL_STORAGE_KEY_CHATS, JSON.stringify(updatedChats));

    // If we deleted the active chat, find another to set active, or reset to null
    if (activeChatId === chatId) {
      if (updatedChats.length > 0) {
        setActiveChatId(updatedChats[0].id);
        localStorage.setItem(LOCAL_STORAGE_KEY_ACTIVE_CHAT, updatedChats[0].id);
      } else {
        setActiveChatId(null);
        localStorage.removeItem(LOCAL_STORAGE_KEY_ACTIVE_CHAT);
      }
    }
  };

  const handleSelectPet = (petId: string | null) => {
    setActivePetId(petId);
    localStorage.setItem(LOCAL_STORAGE_KEY_ACTIVE_PET, petId ? petId : 'null');
    
    // Find if there is an existing session for this pet
    const matchingChats = chats.filter(c => petId === null ? !c.petId : c.petId === petId);
    if (matchingChats.length > 0) {
      setActiveChatId(matchingChats[0].id);
      localStorage.setItem(LOCAL_STORAGE_KEY_ACTIVE_CHAT, matchingChats[0].id);
    } else {
      setActiveChatId(null);
      localStorage.removeItem(LOCAL_STORAGE_KEY_ACTIVE_CHAT);
    }
    
    setActiveView('chat');
  };

  // Create a brand-new blank chat session (like Clicking New Chat in Gemini)
  const handleNewChat = () => {
    const newChatId = 'chat_' + Math.random().toString(36).substr(2, 5);
    const newChat: ChatSession = {
      id: newChatId,
      title: '🆕 开启健康医学咨询',
      petId: activePetId || undefined,
      createdAt: new Date().toLocaleString(),
      messages: []
    };

    const updatedChats = [newChat, ...chats];
    setChats(updatedChats);
    setActiveChatId(newChatId);
    localStorage.setItem(LOCAL_STORAGE_KEY_CHATS, JSON.stringify(updatedChats));
    localStorage.setItem(LOCAL_STORAGE_KEY_ACTIVE_CHAT, newChatId);
    setActiveView('chat');

    // On mobile, collape sidebar to immediately focus on dialogue
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  const handleSelectChat = (chatId: string) => {
    setActiveChatId(chatId);
    localStorage.setItem(LOCAL_STORAGE_KEY_ACTIVE_CHAT, chatId);
    setActiveView('chat');
    
    // Auto sync loaded patient pet context
    const chat = chats.find(c => c.id === chatId);
    const targetPetId = (chat && chat.petId) ? chat.petId : null;
    setActivePetId(targetPetId);
    localStorage.setItem(LOCAL_STORAGE_KEY_ACTIVE_PET, targetPetId ? targetPetId : 'null');

    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  // Append new user and AI messages to active chat
  const handleSendMessage = (content: string, medicalAnalysis?: Message['medicalData']) => {
    let currentChatId = activeChatId;
    let currentChats = [...chats];

    // 1. Lazy session creation if there is no session or list is empty or is temp_empty
    if (!currentChatId || currentChatId === 'temp_empty' || currentChats.length === 0) {
      currentChatId = 'chat_' + Math.random().toString(36).substr(2, 5);
      const newChat: ChatSession = {
        id: currentChatId,
        title: content.length > 10 ? content.slice(0, 10) + '...' : content,
        petId: activePetId || undefined,
        createdAt: new Date().toLocaleString(),
        messages: []
      };
      currentChats = [newChat, ...currentChats];
      setActiveChatId(currentChatId);
      localStorage.setItem(LOCAL_STORAGE_KEY_ACTIVE_CHAT, currentChatId);
    }

    // Locate active target session
    const chatIdx = currentChats.findIndex(c => c.id === currentChatId);
    if (chatIdx === -1) return;

    const session = currentChats[chatIdx];
    const isAi = medicalAnalysis !== undefined || content.startsWith('收到') || content.startsWith('检测到') || content.startsWith('你好');
    
    const newMessage: Message = {
      id: 'msg_' + Math.random().toString(36).substr(2, 5),
      sender: isAi ? 'ai' : 'user',
      content,
      timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
      medicalData: medicalAnalysis
    };

    // Keep updating matching details
    const updatedMessages = [...session.messages, newMessage];
    
    // Update title dynamically if it was a default placeholder
    let updatedTitle = session.title;
    if (session.title.includes('开启健康医学咨询') && !isAi) {
      const petPrefix = activePetId ? `[${pets.find(p => p.id === activePetId)?.name}] ` : '';
      updatedTitle = petPrefix + (content.length > 12 ? content.slice(0, 12) + '...' : content);
    }

    currentChats[chatIdx] = {
      ...session,
      title: updatedTitle,
      messages: updatedMessages,
      petId: activePetId || undefined, // Bind currently loaded patient
    };

    setChats(currentChats);
    localStorage.setItem(LOCAL_STORAGE_KEY_CHATS, JSON.stringify(currentChats));
  };

  const handleClearChat = () => {
    if (!activeChatId) return;
    const updatedChats = chats.map(c => {
      if (c.id === activeChatId) {
        return { ...c, messages: [] };
      }
      return c;
    });
    setChats(updatedChats);
    localStorage.setItem(LOCAL_STORAGE_KEY_CHATS, JSON.stringify(updatedChats));
  };

  // Find active chat object to feed down
  const getActiveChatSession = (): ChatSession => {
    if (activeChatId) {
      const found = chats.find(c => c.id === activeChatId);
      if (found) return found;
    }
    
    // Safe placeholder if none selected yet
    return {
      id: 'temp_empty',
      title: '暂未启动会话',
      messages: [],
      createdAt: ''
    };
  };

  // Main UI Gate: Checks if user has logged in
  if (!user) {
    return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
  }

  const activePetObject = activePetId ? pets.find(p => p.id === activePetId) || null : null;

  return (
    <div id="full-viewport-app-root" className="h-screen w-screen flex bg-slate-100 overflow-hidden relative">
      
      {/* 1. Left drawer navigation */}
      <Sidebar
        user={user}
        pets={pets}
        chats={chats}
        activeChatId={activeChatId}
        activePetId={activePetId}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        onSelectPet={handleSelectPet}
        onAddPetClick={() => {
          setEditingPet(undefined);
          setShowPetModal(true);
        }}
        onLogout={handleLogout}
        onDeletePet={handleDeletePet}
        onDeleteChat={handleDeleteChat}
        onSettingsClick={() => {
          setActiveView('settings');
          if (window.innerWidth < 768) {
            setSidebarOpen(false);
          }
        }}
      />

      {/* Mobile backcover shadow mask for sidebar */}
      {sidebarOpen && (
        <div 
          id="mobile-sidebar-backdrop"
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* 2. Main consultation viewport / Settings screen */}
      {activeView === 'settings' ? (
        <SettingsScreen
          user={user}
          pets={pets}
          onSaveProfile={(updatedUser) => {
            setUser(updatedUser);
            localStorage.setItem(LOCAL_STORAGE_KEY_USER, JSON.stringify(updatedUser));
          }}
          onBack={() => setActiveView('chat')}
        />
      ) : (
        <ChatArea
          user={user}
          activeChat={getActiveChatSession()}
          activePet={activePetObject}
          pets={pets}
          onSendMessage={handleSendMessage}
          onClearChat={handleClearChat}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          onAddPetClick={() => {
            setEditingPet(undefined);
            setShowPetModal(true);
          }}
          onNewChat={handleNewChat}
        />
      )}

      {/* 3. Modal sheet overlay overlay */}
      <AnimatePresence>
        {showPetModal && (
          <PetProfileModal
            onClose={() => setShowPetModal(false)}
            onSave={handleSavePet}
            initialPet={editingPet}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
