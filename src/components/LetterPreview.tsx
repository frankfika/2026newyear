'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Edit3, Check, X } from 'lucide-react';
import { useCapsuleStore } from '@/store/capsuleStore';

export function LetterPreview() {
  const { currentCapsule, setCurrentCapsule, setStep } = useCapsuleStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(
    currentCapsule?.letterContent || ''
  );

  if (!currentCapsule) return null;

  const handleSave = () => {
    setCurrentCapsule({
      ...currentCapsule,
      letterContent: editedContent,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedContent(currentCapsule.letterContent);
    setIsEditing(false);
  };

  const handleConfirm = () => {
    setStep('artifact');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative z-10"
    >
      <motion.button
        onClick={() => setStep('chat')}
        className="absolute top-6 left-6 text-gray-400 hover:text-white transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        ← 返回
      </motion.button>

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl sm:text-3xl font-bold mb-2 text-center"
      >
        预览你的信
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-gray-400 mb-6 text-center"
      >
        确认无误后，我们将为你生成专属的时间信物
      </motion.p>

      {/* 信件内容 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-lg"
      >
        <div className="glass-card p-6 relative">
          {/* 编辑按钮 */}
          {!isEditing && (
            <motion.button
              onClick={() => setIsEditing(true)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Edit3 className="w-4 h-4" />
            </motion.button>
          )}

          {/* 编辑模式按钮 */}
          {isEditing && (
            <div className="absolute top-4 right-4 flex gap-2">
              <motion.button
                onClick={handleCancel}
                className="text-gray-400 hover:text-red-400 transition-colors p-2 hover:bg-white/10 rounded-lg"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className="w-4 h-4" />
              </motion.button>
              <motion.button
                onClick={handleSave}
                className="text-gray-400 hover:text-green-400 transition-colors p-2 hover:bg-white/10 rounded-lg"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Check className="w-4 h-4" />
              </motion.button>
            </div>
          )}

          {/* 信件装饰 */}
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
            <div className="w-16 h-6 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-t-lg opacity-50" />
          </div>

          {/* 信件内容 */}
          {isEditing ? (
            <textarea
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
              className="w-full bg-transparent text-gray-200 leading-relaxed resize-none focus:outline-none min-h-[400px] font-serif"
              autoFocus
            />
          ) : (
            <div className="text-gray-200 leading-relaxed whitespace-pre-wrap font-serif min-h-[300px]">
              {currentCapsule.letterContent}
            </div>
          )}

          {/* 封印标志 */}
          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-center gap-2 text-gray-500 text-sm">
            <span>🔒</span>
            <span>将于 2026年1月1日 解锁</span>
          </div>
        </div>
      </motion.div>

      {/* 确认按钮 */}
      {!isEditing && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 flex gap-4"
        >
          <motion.button
            onClick={handleConfirm}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="glow-button px-8 py-3 rounded-xl font-medium"
          >
            确认，生成时间信物 ✨
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  );
}
