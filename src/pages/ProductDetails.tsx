import React from 'react'
import { useParams, Link } from 'react-router-dom'
import ProductService from '../services/productService'
export default function ProductDetails(){
  const { id } = useParams(); const product = ProductService.getProduct(Number(id))
  if(!product) return <div className="container"><div className="bg-white p-6 rounded shadow">Product not found. <Link to="/products" className="text-indigo-600">Back</Link></div></div>
  return (<div className="container"><div className="bg-white shadow rounded p-6"><h2 className="text-xl font-semibold mb-2">{product[Object.keys(product).find(k=>k!=='id')||'name']}</h2>{Object.entries(product).map(([k,v])=> k==='id'?null:<p key={k}><strong>{k}:</strong> {v}</p>)}<div className="mt-4"><Link to="/products" className="px-3 py-2 bg-gray-200 rounded">Back to list</Link></div></div></div>)
}
