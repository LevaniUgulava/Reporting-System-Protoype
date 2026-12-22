/** A module's position as the report shows it: 1 → "01". */
export const formatPosition = (position: number) => String(position).padStart(2, '0')
