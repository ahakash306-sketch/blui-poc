export const rules = [
  { label: 'At least 8 characters', passes: (value: string) => Array.from(value).length >= 8 },
  { label: 'At least 1 number', passes: (value: string) => /[0-9]/.test(value) },
  { label: 'At least 1 special character', passes: (value: string) => /[\p{P}\p{S}]/u.test(value) }
]
