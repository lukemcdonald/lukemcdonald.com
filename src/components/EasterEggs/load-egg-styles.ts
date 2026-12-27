/** Vite rewrites `import.meta.glob` calls, so only `import.meta.env` can tell it apart from tsx. */
const eggStyleUrls = import.meta.env
  ? import.meta.glob<string>('./eggs/*.css', {
      import: 'default',
      query: '?url',
    })
  : {}

export async function loadEggStyles(id: string) {
  const load = eggStyleUrls[`./eggs/${id}.css`]

  if (!load) {
    return
  }

  const href = await load()

  if (document.querySelector(`link[data-egg-style="${id}"]`)) {
    return
  }

  const { promise, resolve } = Promise.withResolvers<Event>()
  const link = document.createElement('link')

  link.dataset.eggStyle = id
  link.href = href
  link.rel = 'stylesheet'
  link.addEventListener('error', resolve, { once: true })
  link.addEventListener('load', resolve, { once: true })
  document.head.append(link)

  await promise
}
