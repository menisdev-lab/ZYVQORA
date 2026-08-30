export const COUNTRIES = [
  { name: "Pakistan", code: "PK", dial: "+92", flag: "🇵🇰", min: 10, max: 10 },
  { name: "United States", code: "US", dial: "+1", flag: "🇺🇸", min: 10, max: 10 },
  { name: "United Kingdom", code: "GB", dial: "+44", flag: "🇬🇧", min: 10, max: 11 },
  { name: "United Arab Emirates", code: "AE", dial: "+971", flag: "🇦🇪", min: 9, max: 9 },
  { name: "Saudi Arabia", code: "SA", dial: "+966", flag: "🇸🇦", min: 9, max: 9 },
  { name: "India", code: "IN", dial: "+91", flag: "🇮🇳", min: 10, max: 10 },
  { name: "Canada", code: "CA", dial: "+1", flag: "🇨🇦", min: 10, max: 10 },
  { name: "Australia", code: "AU", dial: "+61", flag: "🇦🇺", min: 9, max: 9 },
  { name: "Germany", code: "DE", dial: "+49", flag: "🇩🇪", min: 10, max: 11 },
  { name: "France", code: "FR", dial: "+33", flag: "🇫🇷", min: 9, max: 9 },
  { name: "China", code: "CN", dial: "+86", flag: "🇨🇳", min: 11, max: 11 },
  { name: "Turkey", code: "TR", dial: "+90", flag: "🇹🇷", min: 10, max: 10 },
  { name: "Qatar", code: "QA", dial: "+974", flag: "🇶🇦", min: 8, max: 8 },
  { name: "Bangladesh", code: "BD", dial: "+880", flag: "🇧🇩", min: 10, max: 10 },
];

export function validatePhone(dial: string, number: string) {
  const c = COUNTRIES.find((x) => x.dial === dial);
  const n = number.replace(/\D/g, "");
  if (!c) return "Select a valid country";
  if (n.length < c.min || n.length > c.max)
    return `Invalid number for ${c.name}. Expected ${c.min}${c.min !== c.max ? `–${c.max}` : ""} digits.`;
  return null;
}
