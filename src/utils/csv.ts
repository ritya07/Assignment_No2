import { Product } from '../types'
export function downloadCSV(data: Product[]){
  if(!data||data.length===0) return
  const header = Object.keys(data[0])
  const rows = data.map(r => header.map(h=>JSON.stringify((r as any)[h] ?? '')).join(','))
  const csv = [header.join(','), ...rows].join('\n')
  const blob = new Blob([csv], {type:'text/csv'})
  const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href=url; a.download='products.csv'; a.click(); URL.revokeObjectURL(url)
}
