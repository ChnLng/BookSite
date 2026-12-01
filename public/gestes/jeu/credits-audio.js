// The same per-recording notice is available offline and as plain text.
async function showSources() {
  const response = await fetch('voix.txt')
  if (!response.ok) return
  const sections = (await response.text()).trim().split(/\r?\n\s*\r?\n/)
  const groups = new Map()
  for (const section of sections) {
    const [label, sourceUrl, licenceUrl] = section.split(/\r?\n/)
    if (!label.includes(' · ') || !/^https?:\/\//.test(sourceUrl)) continue
    const [word, author] = label.split(' · ')
    const group = author === 'Chen Wang' ? 'syllabes' : author === 'Yue Tan' ? 'mots' : author === 'AISHELL-3' ? 'aishell' : 'lingua'
    const list = groups.get(group) ?? document.createElement('ul')
    groups.set(group, list)
    const item = document.createElement('li')
    const source = document.createElement('a')
    source.href = sourceUrl
    source.textContent = group === 'lingua' ? word + ' · ' + author.replace(/Speaker: (.+?) Recorder: \1$/, '$1') : word
    item.append(source)
    if (/^https?:\/\//.test(licenceUrl)) {
      const licence = document.createElement('a')
      licence.href = licenceUrl
      licence.textContent = label.split(' · ').at(-1)
      item.append(' · ', licence)
    }
    list.append(item)
  }
  for (const [id, list] of groups) document.getElementById(id).append(list)
}
showSources().catch(() => { /* The full notice stays accessible via the footer. */ })
