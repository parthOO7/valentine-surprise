'use client';

import { useState, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

export default function ProposalInteractive() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [hasAnswered, setHasAnswered] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleYesClick = () => {
    if (!isHydrated) return;

    setHasAnswered(true);
    createConfetti();
  };

  const createConfetti = () => {
    const confettiCount = 50;
    const container = document.body;

    for (let i = 0; i < confettiCount; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.animationDelay = Math.random() * 2 + 's';
      confetti.style.animationDuration = Math.random() * 2 + 2 + 's';
      container?.appendChild(confetti);

      setTimeout(() => {
        confetti?.remove();
      }, 5000);
    }
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary via-rose-600 to-rose-700">
        <div className="text-center text-white">
          <Icon name="HeartIcon" variant="solid" size={64} className="mx-auto mb-4 animate-pulse" />
          <p className="text-xl">Loading your surprise...</p>
        </div>
      </div>);

  }

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary via-rose-600 to-rose-700 relative overflow-hidden py-24 px-6">
      {/* Decorative Floating Hearts */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="floating-heart absolute top-20 left-10 text-white/20">
          <Icon name="HeartIcon" variant="solid" size={60} />
        </div>
        <div className="floating-heart absolute top-40 right-20 text-white/10">
          <Icon name="HeartIcon" variant="solid" size={48} />
        </div>
        <div className="floating-heart absolute bottom-32 left-1/4 text-white/15">
          <Icon name="HeartIcon" variant="solid" size={52} />
        </div>
        <div className="floating-heart absolute top-1/3 right-1/3 text-white/10">
          <Icon name="HeartIcon" variant="solid" size={40} />
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {!hasAnswered ?
        <div className="fade-in-up">
            {/* Heart Icon */}
            <div className="inline-flex items-center justify-center w-24 h-24 mb-8 bg-white/20 backdrop-blur-sm rounded-full">
              <Icon name="HeartIcon" variant="solid" size={48} className="text-white" />
            </div>

            {/* Main Message */}
            <h1 className="text-4xl md:text-6xl font-semibold text-white tracking-tight mb-8 leading-tight">
              You are my{' '}
              <span className="italic">everything</span>
            </h1>

            {/* Proposal Text */}
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 mb-12 border border-white/20">
              <p className="text-xl md:text-2xl text-white leading-relaxed mb-8">
                From the moment we met, you've filled my life with joy, laughter, and love. 
                Every day with you is a gift, and I can't imagine my future without you in it.
              </p>
              <p className="text-2xl md:text-3xl font-semibold text-white mb-8">
                You make me a better person. You are my best friend, my partner, my home.
              </p>
              <p className="text-3xl md:text-4xl font-bold text-white">
                Will you be my Valentine?
              </p>
            </div>

            {/* Couple Image */}
            <div className="mb-12 max-w-2xl mx-auto">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/30">
                <AppImage
                src="/cuties/WhatsApp Image 2026-02-08 at 1.20.45 PM.jpeg"
                alt="Romantic couple holding hands at sunset on beach, golden hour lighting"
                className="w-full h-full object-cover" />

              </div>
            </div>

            {/* Yes Button */}
            <button
            onClick={handleYesClick}
            className="inline-flex items-center justify-center px-16 py-6 text-2xl font-bold text-primary bg-white rounded-full hover:bg-stone-50 transition-all shadow-2xl hover:shadow-3xl gap-3 pulse-animation glow-animation">

              Yes! Forever Yes!
              <Icon name="HeartIcon" variant="solid" size={32} />
            </button>

            <p className="mt-6 text-white/80 text-sm italic">
              (There's only one answer, and you know it's yes ♥)
            </p>
          </div> :

        <div className="fade-in-up">
            {/* Success Message */}
            <div className="inline-flex items-center justify-center w-32 h-32 mb-8 bg-white rounded-full">
              <Icon name="HeartIcon" variant="solid" size={64} className="text-primary" />
            </div>

            <h2 className="text-5xl md:text-7xl font-semibold text-white tracking-tight mb-8 leading-tight">
              You said{' '}
              <span className="italic">YES!</span>
            </h2>

            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 mb-12 border border-white/20">
              <p className="text-2xl md:text-3xl text-white leading-relaxed mb-6">
                You've just made me the happiest person in the world!
              </p>
              <p className="text-xl text-white/90 leading-relaxed">
                This Valentine's Day, and every day after, I promise to love you, 
                cherish you, and make you smile. You are my forever, my always, 
                my everything.
              </p>
            </div>

            {/* Additional Image */}
            <div className="mb-12 max-w-2xl mx-auto">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/30">
                <AppImage
                src="https://images.unsplash.com/photo-1573493176186-21707ccbb753"
                alt="Happy couple kissing and celebrating with hearts around them"
                className="w-full h-[400px] object-cover" />

              </div>
            </div>

            <p className="text-2xl text-white font-semibold">
              Happy Valentine's Day, my love ♥
            </p>
          </div>
        }
      </div>
    </section>);

}