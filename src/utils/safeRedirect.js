/** A path inside this app to return to after signing in, or '' for anything else. */
export function safeRedirectPath(value) {
  return typeof value === 'string' && /^\/(?![/\\])/.test(value) ? value : ''
}
