
import { audioManager } from '../utils/audioManager';
import { useStore } from '../store/useStore';

export const useSoundEffects = () => {
    const isSoundEnabled = useStore((state) => state.isSoundEnabled);

    return {
        playClick: (e?: any) => isSoundEnabled && audioManager.playClick(e),
        playOpen: () => isSoundEnabled && audioManager.playOpen(),
        playClose: () => isSoundEnabled && audioManager.playClose(),
        playHover: (e?: any) => isSoundEnabled && audioManager.playHover(e),
    };
};
