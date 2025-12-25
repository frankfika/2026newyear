import { CapsuleType, Message } from '@/types';

export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export function generateShareCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export function getUnlockDate(): Date {
  return new Date('2026-01-01T00:00:00+08:00');
}

export function getSealDeadline(): Date {
  return new Date('2026-01-01T00:00:00+08:00');
}

export function formatTimeUnit(value: number): string {
  return value.toString().padStart(2, '0');
}

export function getTimeRemaining(targetDate: Date): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
} {
  const now = new Date().getTime();
  const target = targetDate.getTime();
  const total = Math.max(0, target - now);

  return {
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((total % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((total % (1000 * 60)) / 1000),
    total,
  };
}

export function generateLetterFromMessages(
  type: CapsuleType,
  messages: Message[],
  recipientName?: string
): string {
  const userMessages = messages.filter((m) => m.role === 'user');
  const answers = userMessages.map((m) => m.content);

  if (type === 'self') {
    return `亲爱的2026年的自己：

当你读到这封信的时候，已经是2026年了。还记得一年前的跨年夜吗？那时的你正在写下这些文字。

2025年，你最骄傲的事是：${answers[0] || '...'}

那一年也有些遗憾：${answers[1] || '...'}

如果用一个词来形容2025年，那就是：${answers[2] || '...'}

那时的你想对现在的你说：
"${answers[3] || '...'}"

希望2026年的你，比现在更好。无论这一年经历了什么，请记住，你已经很棒了。

来自2025年跨年夜的自己
${new Date().toLocaleDateString('zh-CN')}`;
  }

  if (type === 'friend') {
    return `亲爱的${recipientName || 'TA'}：

这是一封来自2025年的信，穿越了一整年来到你面前。

2025年，我们一起经历过：${answers[1] || '...'}

有些话我一直想对你说：${answers[2] || '...'}

2026年，我希望你：${answers[3] || '...'}

谢谢你出现在我的生命里。

你的朋友
${new Date().toLocaleDateString('zh-CN')}`;
  }

  // stranger
  return `给2026年的陌生人：

你好，未来的朋友。

我在2025年的跨年夜写下这封信，不知道一年后它会送到谁的手中。

我想对你说：${answers[0] || '...'}

我希望收到这封信的你：${answers[1] || '...'}

送你一个词：${answers[2] || '...'}

愿你2026年一切都好。

一个来自2025年的陌生人
${new Date().toLocaleDateString('zh-CN')}`;
}

export function generateArtifactPrompt(
  type: CapsuleType,
  messages: Message[]
): string {
  const userMessages = messages.filter((m) => m.role === 'user');
  const keywords = userMessages.map((m) => m.content).join(' ');

  const basePrompt = 'Abstract digital art, cosmic time capsule, floating in starry space, ethereal glow, purple and gold colors, futuristic, dreamy atmosphere';

  if (type === 'self') {
    return `${basePrompt}, self reflection, mirror, growth, butterfly transformation, ${keywords.slice(0, 50)}`;
  }

  if (type === 'friend') {
    return `${basePrompt}, friendship, two intertwined lights, connection, warm embrace, ${keywords.slice(0, 50)}`;
  }

  return `${basePrompt}, mystery box, random encounter, destiny, cosmic connection, ${keywords.slice(0, 50)}`;
}
