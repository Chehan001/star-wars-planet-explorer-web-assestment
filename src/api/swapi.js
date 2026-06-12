const BASE_URL = 'https://swapi.info/api/planets'

async function fetchJson(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Network response was not ok (${res.status})`)
  return res.json()
}

export async function getPlanets(page = 1, search = '') {
  const q = `${BASE_URL}?page=${page}${search ? `&search=${encodeURIComponent(search)}` : ''}`
  const json = await fetchJson(q)

  if (json.results) return { data: json }
  if (json.objects) return { data: { results: json.objects, next: json.next || null, previous: json.previous || null } }
  if (Array.isArray(json)) return { data: { results: json, next: null, previous: null } }


  const results = json.results || json.objects || []
  return { data: { results, next: null, previous: null } }
}

export async function getPlanetDetails(id) {
  const json = await fetchJson(`${BASE_URL}/${id}`)
  return { data: json }
}
