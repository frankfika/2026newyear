'use client';

import { motion } from 'framer-motion';
import { CapsuleType, TYPE_INFO } from '@/types';
import { useCapsuleStore } from '@/store/capsuleStore';

export function TypeSelector() {
  const { setCapsuleType, setStep } = useCapsuleStore();

  const handleSelect = (type: CapsuleType) => {
    setCapsuleType(type);
    setStep('chat');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative z-10"
    >
      <motion.button
        onClick={() => useCapsuleStore.getState().setStep('home')}
        className="absolute top-6 left-6 text-gray-400 hover:text-white transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        ← 返回
      </motion.button>

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl sm:text-3xl font-bold mb-3 text-center"
      >
        选择你的时间胶囊
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-gray-400 mb-10 text-center"
      >
        这封信将在2026年1月1日解锁
      </motion.p>

      <div className="grid gap-4 w-full max-w-md">
        {(Object.keys(TYPE_INFO) as CapsuleType[]).map((type, index) => {
          const info = TYPE_INFO[type];
          return (
            <motion.button
              key={type}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 + 0.2 }}
              whileHover={{ scale: 1.02, x: 5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelect(type)}
              className="glass-card p-5 flex items-center gap-4 text-left hover:border-purple-500/50 transition-all cursor-pointer group"
            >
              <span className="text-4xl group-hover:scale-110 transition-transform">
                {info.icon}
              </span>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white group-hover:text-purple-300 transition-colors">
                  {info.title}
                </h3>
                <p className="text-sm text-gray-400">{info.description}</p>
              </div>
              <span className="text-gray-500 group-hover:text-purple-400 transition-colors">
                →
              </span>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
