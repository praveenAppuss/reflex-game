export function getConfiguredDeploymentUrl(envOverride) {
  const env =
    envOverride ??
    (typeof import.meta !== 'undefined' && import.meta.env
      ? import.meta.env
      : undefined)
  const rawUrl = env?.VITE_APP_URL
  if (typeof rawUrl !== 'string') {
    return null
  }
  const trimmed = rawUrl.trim()
  if (!trimmed) {
    return null
  }
  try {
    const parsed = new URL(trimmed)
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString()
    }
  } catch {
    return null
  }
  return null
}

export function buildShareOnXText({
  averageReaction,
  bestReaction,
  deploymentUrl,
}) {
  const avgText = typeof averageReaction === 'number' ? `${averageReaction} ms` : '--'
  const bestText = typeof bestReaction === 'number' ? `${bestReaction} ms` : '--'
  const resolvedUrl =
    deploymentUrl !== undefined ? deploymentUrl : getConfiguredDeploymentUrl()

  const baseMessage = `I averaged ${avgText} (best: ${bestText}) on REFLEX! Think you have faster reflexes? Try to beat my score.`

  if (resolvedUrl) {
    return `${baseMessage} ${resolvedUrl}`
  }
  return baseMessage
}

export function buildShareOnXUrl(params) {
  const text = buildShareOnXText(params)
  return `https://x.com/intent/tweet?text=${encodeURIComponent(text)}`
}
