function reviveNullPrototype(value: unknown, seen: WeakSet<object>): unknown {
  if (!value || typeof value !== 'object') return value
  if (seen.has(value)) return value
  seen.add(value)

  if (Array.isArray(value)) {
    for (let index = 0; index < value.length; index += 1) {
      value[index] = reviveNullPrototype(value[index], seen)
    }
    return value
  }

  if (Object.getPrototypeOf(value) === null) {
    const next: Record<string, unknown> = {}
    for (const key of Object.keys(value)) {
      next[key] = reviveNullPrototype((value as Record<string, unknown>)[key], seen)
    }
    return next
  }

  if (Object.getPrototypeOf(value) === Object.prototype) {
    const record = value as Record<string, unknown>
    for (const key of Object.keys(record)) {
      record[key] = reviveNullPrototype(record[key], seen)
    }
  }

  return value
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:rendered', ({ ssrContext }) => {
    if (!ssrContext?.payload) return
    reviveNullPrototype(ssrContext.payload, new WeakSet())
  })
})
