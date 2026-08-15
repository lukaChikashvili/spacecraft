"use client"
import React, { createContext, useContext, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';

type PanelId = 'home' | 'about' | 'skills' | 'projects' | 'contact';

interface TransitionContextValue {
  warpSpeed: { current: number };
  cameraFov: { current: number };
  activePanel: PanelId;
  isTransitioning: boolean;
  triggerTransition: (panel: PanelId) => void;
}

const TransitionContext = createContext<TransitionContextValue | null>(null);

export const useTransition = () => {
  const ctx = useContext(TransitionContext);
  if (!ctx) throw new Error('useTransition must be used within TransitionProvider');
  return ctx;
};

export const TransitionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const warpSpeed = useRef({ current: 0.5 }).current;
  const cameraFov = useRef({ current: 70 }).current;
  const [activePanel, setActivePanel] = useState<PanelId>('home');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const triggerTransition = useCallback((panel: PanelId) => {
    if (isTransitioning || panel === activePanel) return;
    setIsTransitioning(true);

    const tl = gsap.timeline({
      onComplete: () => setIsTransitioning(false),
    });

    // camera punches in
    tl.to(cameraFov, {
      current: 40,
      duration: 0.8,
      ease: 'power3.in',
    }, 0);

    // stars stretch into warp streaks
    tl.to(warpSpeed, {
      current: 40,
      duration: 0.6,
      ease: 'power2.in',
    }, 0);

    // swap panel content at the peak of the warp — hidden by the visual chaos
    tl.call(() => setActivePanel(panel), [], 0.55);

    // settle back
    tl.to(cameraFov, {
      current: 70,
      duration: 1,
      ease: 'power3.out',
    }, 0.7);
    tl.to(warpSpeed, {
      current: 0.5,
      duration: 1,
      ease: 'power2.out',
    }, 0.7);
  }, [isTransitioning, activePanel]);

  return (
    <TransitionContext.Provider
      value={{ warpSpeed, cameraFov, activePanel, isTransitioning, triggerTransition }}
    >
      {children}
    </TransitionContext.Provider>
  );
};