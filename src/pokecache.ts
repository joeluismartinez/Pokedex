import {setInterval} from "node:timers";

type CacheEntry<T> = {
  createdAt: number;
  value: T;
}

export class Cache {
  private cache = new Map<string, CacheEntry<any>>();
  private reapIntervalId: NodeJS.Timeout | undefined = undefined;
  private readonly interval: number = 1000;

  constructor(n: number) {
    this.interval = n;
    this.startReapLoop();
  }

  public addToCache(key: string, value: any) {
    const entry: CacheEntry<any> = {
      createdAt: Date.now(),
      value,
    };
    this.cache.set(key, entry);
  }

  public getFromCache(key: string): any | undefined {
    return this.cache.get(key)?.value;
  }

  public stopReapLoop() {
    clearInterval(this.reapIntervalId);
  }

  public getKey(key: string) {
    return this.cache.has(key);
  }

  private reap() {
    this.cache.forEach((entry, key) => {
      if (entry.createdAt < Date.now() - this.interval) {
        this.cache.delete(key);
      }
    });
  }

  private startReapLoop() {
    this.reapIntervalId = setInterval(() => {
      this.reap();
    }, this.interval);
  }
}
