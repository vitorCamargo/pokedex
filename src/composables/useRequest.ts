import { shallowRef, watchEffect } from 'vue'

/**
 * Runs an async request and exposes its state. It runs again when a reactive
 * value read by `request` changes. Only values read before the first `await`
 * are tracked.
 */
export function useRequest<T>(request: (signal: AbortSignal) => Promise<T>) {
  const data = shallowRef<T>()
  const error = shallowRef<Error>()
  const loading = shallowRef(false)

  watchEffect(async (onCleanup) => {
    const controller = new AbortController()
    const { signal } = controller
    // Called before the next run and when the component unmounts.
    onCleanup(() => controller.abort())

    data.value = undefined
    error.value = undefined
    loading.value = true

    try {
      const result = await request(signal)
      if (!signal.aborted) data.value = result
    } catch (cause) {
      if (!signal.aborted) error.value = cause instanceof Error ? cause : new Error(String(cause))
    } finally {
      // A cancelled request must not turn off the loading of the next one.
      if (!signal.aborted) loading.value = false
    }
  })

  return { data, error, loading }
}
