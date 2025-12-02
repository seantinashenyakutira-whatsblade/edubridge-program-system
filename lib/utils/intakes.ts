/**
 * Calculate available intakes for applications
 * Returns July and January intakes up to 5 years from now
 * Example: Today is Dec 2, 2025 -> latest intake is Dec 2030 (January 2030, July 2030, January 2031)
 */
export function getAvailableIntakes(): { label: string; date: Date }[] {
  const today = new Date()
  const currentYear = today.getFullYear()
  const currentMonth = today.getMonth() // 0-11
  
  const intakes: { label: string; date: Date }[] = []
  
  // Calculate intakes for next 5 years
  for (let yearOffset = 0; yearOffset <= 5; yearOffset++) {
    const year = currentYear + yearOffset
    
    // Add January intake
    const januaryDate = new Date(year, 0, 1) // January 1
    if (januaryDate > today) {
      intakes.push({
        label: `January ${year}`,
        date: januaryDate
      })
    }
    
    // Add July intake
    const julyDate = new Date(year, 6, 1) // July 1
    if (julyDate > today) {
      intakes.push({
        label: `July ${year}`,
        date: julyDate
      })
    }
  }
  
  return intakes.sort((a, b) => a.date.getTime() - b.date.getTime())
}

/**
 * Format date to display format (e.g., "January 2025")
 */
export function formatIntakeDate(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
}

/**
 * Get next available intake
 */
export function getNextIntake(): { label: string; date: Date } | null {
  const intakes = getAvailableIntakes()
  return intakes.length > 0 ? intakes[0] : null
}
