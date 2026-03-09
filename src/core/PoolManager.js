/**
 * PoolManager.js
 * Manages object pools to reduce garbage collection.
 */
export class PoolManager {
    constructor() {
        this.pools = new Map();
    }

    // Create a pool with initial objects
    createPool(key, factoryFn, initialSize) {
        const pool = [];
        for (let i = 0; i < initialSize; i++) {
            pool.push({
                active: false,
                item: factoryFn()
            });
        }
        this.pools.set(key, pool);
    }

    // Get an available object from the pool
    get(key) {
        const pool = this.pools.get(key);
        if (!pool) return null;
        for (let i = 0; i < pool.length; i++) {
            if (!pool[i].active) {
                pool[i].active = true;
                return pool[i].item;
            }
        }
        return null; // Pool exhausted
    }

    // Return an object to the pool
    recycle(key, item) {
        const pool = this.pools.get(key);
        if (!pool) return;
        const wrapper = pool.find(w => w.item === item);
        if (wrapper) wrapper.active = false;
    }
}