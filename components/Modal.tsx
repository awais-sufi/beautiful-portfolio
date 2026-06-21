
import React, { ReactNode, useEffect, useState } from 'react';
import { XIcon } from './icons';
import { useSoundEffects } from '../hooks/useSoundEffects';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  variant?: 'default' | 'fullscreen';
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children, variant = 'default' }) => {
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);
  const { playOpen, playClose } = useSoundEffects();

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
        playOpen();
        setIsAnimatingOut(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleClose = () => {
    playClose();
    setIsAnimatingOut(true);
    setTimeout(onClose, 400); // match animation duration
  };

  if (!isOpen && !isAnimatingOut) return null;

  const isFullscreen = variant === 'fullscreen';

  return (
    <div
      className={`fixed inset-0 z-[150] flex justify-center items-center ${isFullscreen ? 'p-0' : 'p-4'}`}
      onClick={handleClose}
      aria-modal="true"
      role="dialog"
      data-state={isOpen && !isAnimatingOut ? 'open' : 'closed'}
    >
      <div className={`modal-overlay fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${isAnimatingOut ? 'opacity-0' : 'opacity-100'}`} />
      
      <div
        className={`modal-content bg-glass-bg backdrop-blur-xl border border-glass-border shadow-2xl relative transition-all duration-300 transform ${
            isFullscreen 
            ? 'w-full h-full rounded-none border-none' 
            : 'w-full max-w-lg max-h-[90vh] rounded-lg p-6 md:p-8'
        } overflow-y-auto custom-scrollbar ${
            isAnimatingOut 
            ? 'opacity-0 scale-95 translate-y-4' 
            : 'opacity-100 scale-100 translate-y-0'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className={`absolute z-50 text-text-secondary hover:text-text-primary transition-colors bg-background-secondary/50 rounded-full p-2 backdrop-blur-md hover:bg-background-tertiary ${
              isFullscreen ? 'top-6 right-6' : 'top-4 right-4'
          }`}
          aria-label="Close modal"
        >
          <XIcon size={24} />
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
