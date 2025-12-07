import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductService from '../services/productService'
import { downloadCSV } from '../utils/csv'
import { Product } from '../types'
export default function Products(){
  const products = useMemo(()=> ProductService.getProducts(), [])
  const [filter,setFilter]=useState('')
  const [grid,setGrid]=useState(false)
  const filtered = products.filter((p:Product)=> (Object.values(p).join(' ').toLowerCase()).includes(filter.toLowerCase()))
  const totalProducts = filtered.length
  const totalValue = filtered.reduce((s:number,p:Product)=> s + (p.total || 0),0) // Use p.total
  const headers = products[0]? ['name', 'quantity', 'unitPrice', 'total'] : [] // Explicitly define headers
  return (<div className="container">
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-xl font-semibold">Product List</h2>
      <div className="flex gap-2">
        <button onClick={()=>downloadCSV(filtered)} className="px-3 py-2 bg-green-600 text-white rounded">Download CSV</button>
        <button onClick={()=>setGrid(!grid)} className="px-3 py-2 bg-indigo-600 text-white rounded">{grid?'Table View':'Grid View'}</button>
        <Link to="/" className="px-3 py-2 bg-gray-200 rounded">Upload another</Link>
      </div>
    </div>
    <div className="grid grid-cols-3 gap-4 mb-6">
      <div className="bg-white p-4 rounded shadow"><div className="text-sm text-gray-500">Total Products</div><div className="text-2xl font-bold">{totalProducts}</div></div>
      <div className="bg-white p-4 rounded shadow"><div className="text-sm text-gray-500">Inventory Value</div><div className="text-2xl font-bold">${totalValue.toFixed(2)}</div></div>
      <div className="bg-white p-4 rounded shadow"><div className="text-sm text-gray-500">Categories</div><div className="text-2xl font-bold">{0}</div></div>
    </div>
    <div className="bg-white rounded shadow overflow-x-auto">
      <div className="p-4"><input className="w-full border rounded p-2" placeholder="Search..." value={filter} onChange={e=>setFilter(e.target.value)} /></div>
      {grid ? (<div className="p-4 grid grid-cols-3 gap-4">{filtered.map((p:any)=>(<div key={p.id} className="bg-white p-4 rounded shadow"><h3 className="font-bold">{p[headers[0]]}</h3><p className="text-sm text-gray-500">{p[headers[1]]}</p><p>{p[headers[2]]}</p><Link to={`/products/${p.id}`} className="text-indigo-600">Details</Link></div>))}</div>) : (
        <table className="min-w-full divide-y">
          <thead className="bg-gray-50"><tr>{headers.map(h=>(<th key={h} className="px-6 py-3 text-left text-sm font-medium text-gray-500">{h}</th>))}<th></th></tr></thead>
          <tbody className="bg-white divide-y">{filtered.map((p:any)=>(<tr key={p.id} className="hover:bg-gray-50">{headers.map(h=>(<td key={h} className="px-6 py-4 whitespace-nowrap">{p[h]}</td>))}<td className="px-6 py-4 whitespace-nowrap text-right"><Link to={`/products/${p.id}`} className="text-indigo-600">Details</Link></td></tr>))}</tbody>
        </table>
      )}
    </div>
  </div>)
}
