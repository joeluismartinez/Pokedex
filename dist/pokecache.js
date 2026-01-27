import { setInterval } from "node:timers";
export class Cache {
    cache = new Map();
    reapIntervalId = undefined;
    interval = 1000;
    constructor(n) {
        this.interval = n;
        this.startReapLoop();
    }
    addToCache(key, value) {
        const entry = {
            createdAt: Date.now(),
            value,
        };
        this.cache.set(key, entry);
    }
    getFromCache(key) {
        return this.cache.get(key)?.value;
    }
    stopReapLoop() {
        clearInterval(this.reapIntervalId);
    }
    getKey(key) {
        return this.cache.has(key);
    }
    reap() {
        this.cache.forEach((entry, key) => {
            if (entry.createdAt < Date.now() - this.interval) {
                this.cache.delete(key);
            }
        });
    }
    startReapLoop() {
        this.reapIntervalId = setInterval(() => {
            this.reap();
        }, this.interval);
    }
}
