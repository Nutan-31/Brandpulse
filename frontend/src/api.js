
const BASE = '/api'

async function req(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  if (!res.ok) {
    let message = `HTTP ${res.status}`

    try {
      const errorData = await res.json()
      message =
        errorData.detail ||
        errorData.message ||
        message
    } catch {
      message = await res.text().catch(() => message)
    }

    throw new Error(message)
  }

  return res.json()
}

export const api = {
  // Brand
  saveBrand: (config) =>
    req('/brand', {
      method: 'POST',
      body: JSON.stringify(config),
    }),

  getBrand: () =>
    req('/brand'),

  // Trends
  getTrends: (brand) =>
    req('/trends', {
      method: 'POST',
      body: JSON.stringify(brand),
    }),

  // AI Content Ideas
  generateIdeas: (brand, trends) =>
    req('/generate', {
      method: 'POST',
      body: JSON.stringify({
        brand,
        trends: trends || {},
      }),
    }),

  // Shoot-it-yourself Video Blueprint
  generateVideoBlueprint: (idea, brand) =>
    req('/video/blueprint', {
      method: 'POST',
      body: JSON.stringify({
        idea,
        brand,
      }),
    }),

  // Automatic Video Generation — retained
  startVideo: (idea, brand) =>
    req('/video', {
      method: 'POST',
      body: JSON.stringify({
        idea,
        brand,
      }),
    }),

  // Video Status
  getVideoStatus: (jobId) =>
    req(`/video/${encodeURIComponent(jobId)}`),

  // Video Download
  downloadUrl: (jobId) =>
    `${BASE}/download/${encodeURIComponent(jobId)}`,
}
