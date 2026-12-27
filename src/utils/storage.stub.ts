const storageMethods = {
  getItem(this: Record<string, string>, key: string) {
    return this[key] ?? null
  },
  removeItem(this: Record<string, string>, key: string) {
    Reflect.deleteProperty(this, key)
  },
  setItem(this: Record<string, string>, key: string, value: string) {
    this[key] = value
  },
}

/** Test stand-in for `localStorage`. As in a browser, stored keys are own properties. */
export function installStorage(items: Record<string, string> = {}) {
  const storage: Record<string, string> = Object.assign(Object.create(storageMethods), items)

  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: storage })

  return storage
}
