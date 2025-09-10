export const currency = (v: number, currency = 'NGN', locale = 'en-NG') =>
    new Intl.NumberFormat(locale, { style: 'currency', currency }).format(v)

export const parseNumber = (v: string) => {
    const n = Number(v.replace(/[^0-9.-]/g, ''))
    return isNaN(n) ? 0 : n
}
