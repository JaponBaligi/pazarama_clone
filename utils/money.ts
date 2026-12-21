export function formatTry(kurus: number): string {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
  }).format((Number(kurus) || 0) / 100)
}
