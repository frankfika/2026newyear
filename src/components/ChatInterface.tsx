'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send } from 'lucide-react';
import { useCapsuleStore } from '@/store/capsuleStore';
import { CONVERSATION_STEPS, Message } from '@/types';
import { generateId, generateLetterFromMessages } from '@/lib/utils';

export function ChatInterface() {
  const { capsuleType, messages, addMessage, setStep, setCurrentCapsule } =
    useCapsuleStore();
  const [input, setInput] = useState('');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [recipientName, setRecipientName] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const steps = capsuleType ? CONVERSATION_STEPS[capsuleType] : [];
  const currentStep = steps[currentStepIndex];
  const isComplete = currentStepIndex >= steps.length;

  useEffect(() => {
    // 发送第一个问题
    if (messages.length === 0 && currentStep) {
      setTimeout(() => {
        const aiMessage: Message = {
          id: generateId(),
          role: 'assistant',
          content: currentStep.question,
          timestamp: new Date(),
        };
        addMessage(aiMessage);
      }, 500);
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    // 保存好友名字
    if (capsuleType === 'friend' && currentStepIndex === 0) {
      setRecipientName(input.trim());
    }

    // 添加用户消息
    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };
    addMessage(userMessage);
    setInput('');

    // 检查是否还有下一个问题
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      setIsTyping(true);
      setTimeout(() => {
        const aiMessage: Message = {
          id: generateId(),
          role: 'assistant',
          content: steps[nextIndex].question,
          timestamp: new Date(),
        };
        addMessage(aiMessage);
        setCurrentStepIndex(nextIndex);
        setIsTyping(false);
      }, 800);
    } else {
      // 对话完成，生成信件
      setIsTyping(true);
      setTimeout(() => {
        const completeMessage: Message = {
          id: generateId(),
          role: 'assistant',
          content: '太棒了！我已经把你的心意整理成了一封信，让我来帮你看看效果...',
          timestamp: new Date(),
        };
        addMessage(completeMessage);
        setCurrentStepIndex(nextIndex);
        setIsTyping(false);

        // 生成信件内容并跳转预览
        setTimeout(() => {
          const allMessages = [...messages, userMessage];
          const letterContent = generateLetterFromMessages(
            capsuleType!,
            allMessages,
            recipientName || input.trim()
          );

          setCurrentCapsule({
            id: generateId(),
            type: capsuleType!,
            content: '',
            letterContent,
            messages: allMessages,
            recipientName: capsuleType === 'friend' ? (recipientName || input.trim()) : undefined,
            status: 'creating',
            createdAt: new Date(),
            unlocksAt: new Date('2026-01-01T00:00:00+08:00'),
          });

          setStep('preview');
        }, 1500);
      }, 800);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col relative z-10"
    >
      {/* 头部 */}
      <div className="p-4 sm:p-6 flex items-center justify-between border-b border-white/10">
        <motion.button
          onClick={() => {
            useCapsuleStore.getState().resetChat();
            setStep('select-type');
          }}
          className="text-gray-400 hover:text-white transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          ← 返回
        </motion.button>
        <div className="text-sm text-gray-400">
          {currentStepIndex + 1} / {steps.length}
        </div>
      </div>

      {/* AI 角色介绍 */}
      <div className="px-4 py-3 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
            <span className="text-lg">🔮</span>
          </div>
          <div>
            <div className="font-medium text-sm">时间守护者</div>
            <div className="text-xs text-gray-500">AI Time Keeper</div>
          </div>
        </div>
      </div>

      {/* 消息列表 */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex ${
                message.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-[85%] sm:max-w-[70%] px-4 py-3 rounded-2xl ${
                  message.role === 'user'
                    ? 'bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-br-md'
                    : 'glass-card text-gray-100 rounded-bl-md'
                }`}
              >
                {message.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* 打字指示器 */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="glass-card px-4 py-3 rounded-2xl rounded-bl-md">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 输入框 */}
      {!isComplete && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 sm:p-6 border-t border-white/10"
        >
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={currentStep?.placeholder || '写下你的回答...'}
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
              disabled={isTyping}
            />
            <motion.button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glow-button px-4 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
