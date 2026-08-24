export type CacheEntry<T> = {
    createdAt: number;
    val: T;
}

export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;

    constructor(intervalStart: number) {
        this.#interval = intervalStart;
        this.#startReapLoop();
    }

    #reap() {
        const keysToDelete: string[] = [];
        for (const [key, entry] of this.#cache) {
            if (entry.createdAt < Date.now() - this.#interval) {
                keysToDelete.push(key);
            }
        }
        for (const key of keysToDelete) {
            this.#cache.delete(key);
        }
    }

    // #reap() {
    //   const now = Date.now();
    //   for (const [key, entry] of this.#cache) {
    //     if (now - entry.createdAt > this.#interval) {
    //       this.#cache.delete(key);
    //     }
    //   }
    // }

    // #startReapLoop() {
    //     if (this.#reapIntervalId) {
    //       const intervalId = setInterval(this.#reap, this.#interval);
    //       this.#reapIntervalId = intervalId;
    //     }
    // }

    #startReapLoop() {
      this.#reapIntervalId = setInterval(() => {
        this.#reap();
      }, this.#interval);
    }

    stopReapLoop() {
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }

    add<T>(key: string, val: T) {
        const entry: CacheEntry<T> = {
            createdAt: Date.now(),
            val: val,
        }
        this.#cache.set(key, entry);
    }

    get<T>(key: string): T | undefined {
        const entry = this.#cache.get(key);
        if (entry === undefined) {
            return undefined;
        }
        return entry.val as T;
    }
}
