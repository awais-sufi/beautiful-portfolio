
import React, { useEffect } from 'react';
import { useStore } from '../store/useStore';
import { CheckIcon, XIcon, SparklesIcon, BugIcon } from './icons';

const Toast: React.FC = () => {
    const { toasts, removeToast } = useStore();

    return (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[150] flex flex-col gap-2 pointer-events-none">
            {toasts.map((toast) => (
                <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
            ))}
        </div>
    );
};

const ToastItem: React.FC<{ toast: any, onRemove: (id: string) => void }> = ({ toast, onRemove }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onRemove(toast.id);
        }, 3000);
        return () => clearTimeout(timer);
    }, [toast.id, onRemove]);

    const getIcon = () => {
        switch (toast.type) {
            case 'success': return <CheckIcon size={16} />;
            case 'error': return <BugIcon size={16} />;
            case 'info': return <SparklesIcon size={16} />;
            default: return <SparklesIcon size={16} />;
        }
    };

    const getColors = () => {
        switch (toast.type) {
            case 'success': return 'bg-green-500/10 border-green-500/20 text-green-500';
            case 'error': return 'bg-red-500/10 border-red-500/20 text-red-500';
            default: return 'bg-accent/10 border-accent/20 text-accent';
        }
    };

    return (
        <div className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-full border backdrop-blur-md shadow-lg animate-in slide-in-from-top-2 ${getColors()}`}>
            {getIcon()}
            <span className="text-sm font-bold text-text-primary">{toast.message}</span>
            <button onClick={() => onRemove(toast.id)} className="opacity-50 hover:opacity-100 ml-2">
                <XIcon size={14} />
            </button>
        </div>
    );
};

export default Toast;
