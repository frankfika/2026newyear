export type CapsuleType = 'self' | 'friend' | 'stranger';

export type CapsuleStatus = 'creating' | 'sealed' | 'unlocked';

export interface Message {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  timestamp: Date;
}

export interface Capsule {
  id: string;
  type: CapsuleType;
  content: string;
  letterContent: string;
  messages: Message[];
  recipientName?: string;
  recipientContact?: string;
  artifactPrompt?: string;
  status: CapsuleStatus;
  createdAt: Date;
  unlocksAt: Date;
  txHash?: string;
  shareCode?: string;
}

export interface AppState {
  step: 'home' | 'select-type' | 'chat' | 'preview' | 'artifact' | 'share' | 'invite' | 'complete' | 'my-capsules';
  capsuleType: CapsuleType | null;
  messages: Message[];
  currentCapsule: Capsule | null;
  capsules: Capsule[];
  totalCapsules: number;
}

export interface ConversationStep {
  question: string;
  key: string;
  placeholder?: string;
}

export const CONVERSATION_STEPS: Record<CapsuleType, ConversationStep[]> = {
  self: [
    { question: '2025年让你最骄傲的一件事是什么？', key: 'proud', placeholder: '可以是工作成就、个人成长、或者一个小小的进步...' },
    { question: '这一年里，有什么遗憾或者未完成的事吗？', key: 'regret', placeholder: '没有遗憾的人生反而不完整呢...' },
    { question: '用一个词来形容你的2025年，会是什么？', key: 'keyword', placeholder: '一个词，承载一整年的记忆...' },
    { question: '对2026年的自己，你想说什么？', key: 'message', placeholder: '未来的你一定会感谢现在的你...' },
  ],
  friend: [
    { question: '你想给谁写这封信？TA叫什么名字？', key: 'name', placeholder: '写下TA的名字或昵称...' },
    { question: '2025年，你们一起经历过什么难忘的事？', key: 'memory', placeholder: '一起旅行、一起哭过笑过...' },
    { question: '有什么话一直想对TA说，却没说出口？', key: 'unsaid', placeholder: '趁着跨年，把心里话写下来吧...' },
    { question: '对2026年的TA，你有什么祝福和期待？', key: 'wish', placeholder: '你的祝福会在一年后送达...' },
  ],
  stranger: [
    { question: '如果你能对2026年的一个陌生人说一句话，你想说什么？', key: 'message', placeholder: '这条消息会在一年后随机送达给另一个参与者...' },
    { question: '你希望收到这条消息的人正在经历什么？', key: 'hope', placeholder: '也许TA正在迷茫、也许TA刚获得成功...' },
    { question: '用一个词送给这位未来的陌生人', key: 'keyword', placeholder: '勇气、希望、爱...' },
  ],
};

export const TYPE_INFO: Record<CapsuleType, { title: string; description: string; icon: string }> = {
  self: {
    title: '写给自己',
    description: '给一年后的自己一封信，记录此刻的心情和期待',
    icon: '💫',
  },
  friend: {
    title: '写给好友',
    description: '给TA一个2026年的惊喜，你的话语会在一年后送达',
    icon: '💌',
  },
  stranger: {
    title: '给陌生人',
    description: '盲盒祝福，在2026年与另一位参与者相遇',
    icon: '🎲',
  },
};
