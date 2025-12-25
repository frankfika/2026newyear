'use client';

import { AnimatePresence } from 'framer-motion';
import { useCapsuleStore } from '@/store/capsuleStore';
import {
  Starfield,
  HomePage,
  TypeSelector,
  ChatInterface,
  LetterPreview,
  ArtifactGenerator,
  InviteFriend,
  ShareCard,
  CompletePage,
  MyCapsules,
} from '@/components';

export default function Home() {
  const { step } = useCapsuleStore();

  const renderStep = () => {
    switch (step) {
      case 'home':
        return <HomePage />;
      case 'select-type':
        return <TypeSelector />;
      case 'chat':
        return <ChatInterface />;
      case 'preview':
        return <LetterPreview />;
      case 'artifact':
        return <ArtifactGenerator />;
      case 'invite':
        return <InviteFriend />;
      case 'share':
        return <ShareCard />;
      case 'complete':
        return <CompletePage />;
      case 'my-capsules':
        return <MyCapsules />;
      default:
        return <HomePage />;
    }
  };

  return (
    <main className="min-h-screen relative overflow-hidden">
      <Starfield />
      <AnimatePresence mode="wait">{renderStep()}</AnimatePresence>
    </main>
  );
}
