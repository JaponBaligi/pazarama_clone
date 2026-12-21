export interface FieldRule {
  required?: boolean
  email?: boolean
  min?: number
  phone?: boolean
  pattern?: RegExp
  patternMessage?: string
}

export function useFormValidation() {
  const errors = ref<Record<string, string>>({})

  function validate(values: Record<string, string>, rules: Record<string, FieldRule>) {
    const next: Record<string, string> = {}
    for (const [field, rule] of Object.entries(rules)) {
      const value = String(values[field] || '').trim()
      if (rule.required && !value) next[field] = 'Bu alan zorunludur.'
      else if (rule.email && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) next[field] = 'Geçerli bir e-posta girin.'
      else if (rule.min && value.length < rule.min) next[field] = `En az ${rule.min} karakter girin.`
      else if (rule.phone && value && !/^0?5\d{9}$/.test(value.replace(/\s/g, ''))) next[field] = 'Geçerli bir telefon girin.'
      else if (rule.pattern && value && !rule.pattern.test(value.replace(/\s/g, ''))) {
        next[field] = rule.patternMessage || 'Geçerli bir değer girin.'
      }
    }
    errors.value = next
    return Object.keys(next).length === 0
  }

  return { errors, validate }
}
