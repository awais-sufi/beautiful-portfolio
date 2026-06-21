
// Service to simulate real-time backend telemetry
// This demonstrates understanding of monitoring, metrics, and data streams.

export interface SystemMetrics {
    cpu: number;
    memory: number;
    latency: number;
    requests: number;
    dbStatus: 'Connected' | 'Syncing' | 'Offline';
}

class AnalyticsService {
    private listeners: ((metrics: SystemMetrics) => void)[] = [];
    private interval: ReturnType<typeof setInterval> | null = null;
    private loadSpike = 0;

    private startMonitoring() {
        if (this.interval) return;

        this.interval = setInterval(() => {
            const metrics = this.generateMetrics();
            this.notifyListeners(metrics);
            // Decay spike
            if (this.loadSpike > 0) this.loadSpike *= 0.8;
            if (this.loadSpike < 1) this.loadSpike = 0;
        }, 1500); // Faster updates for smoother feel
    }

    private stopMonitoring() {
        if (!this.interval) return;

        clearInterval(this.interval);
        this.interval = null;
    }

    // Call this to simulate backend work
    public spikeLoad(amount: number = 30) {
        this.loadSpike = Math.min(this.loadSpike + amount, 100);
        // Immediate update for responsiveness
        this.notifyListeners(this.generateMetrics());
    }

    private generateMetrics(): SystemMetrics {
        const baseCpu = 10 + Math.random() * 10;
        const baseMem = 30 + Math.random() * 5;
        
        return {
            cpu: Math.min(baseCpu + this.loadSpike, 100), 
            memory: Math.min(baseMem + (this.loadSpike * 0.5), 100), 
            latency: 20 + (this.loadSpike * 2) + Math.random() * 50, 
            requests: Math.floor((Math.random() * 50) + (this.loadSpike * 10)), 
            dbStatus: Math.random() > 0.05 ? 'Connected' : 'Syncing'
        };
    }

    public subscribe(callback: (metrics: SystemMetrics) => void) {
        this.listeners.push(callback);
        callback(this.generateMetrics());
        this.startMonitoring();

        return () => {
            this.listeners = this.listeners.filter(cb => cb !== callback);
            if (this.listeners.length === 0) {
                this.stopMonitoring();
            }
        };
    }

    private notifyListeners(metrics: SystemMetrics) {
        this.listeners.forEach(cb => cb(metrics));
    }
}

export const analytics = new AnalyticsService();
