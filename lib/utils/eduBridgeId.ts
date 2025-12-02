/**
 * Generate a unique Edubridge ID in the format edu######
 * Example: edu123456
 */
export function generateEduBridgeId(): string {
  const randomNum = Math.floor(Math.random() * 1000000).toString().padStart(6, '0')
  return `edu${randomNum}`
}

/**
 * Validate Edubridge ID format
 */
export function isValidEduBridgeId(id: string): boolean {
  const pattern = /^edu\d{6}$/
  return pattern.test(id)
}
