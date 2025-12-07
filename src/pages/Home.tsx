import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import TableParser from '../services/tableParser'
import ProductService from '../services/productService'
import { BillDetails } from '../types'
export default function Home(){
  const [file,setFile]=useState<File|null>(null)
  const [loading,setLoading]=useState(false)
  const [msg,setMsg]=useState('')
  const [opencvReady,setOpencvReady]=useState(false)
  const navigate=useNavigate()
  const [billDetails, setBillDetails] = useState<BillDetails | null>(null); // New state for bill details
  useEffect(()=>{ const check=()=>{ if((window as any).cv && (window as any).cv.Mat) setOpencvReady(true); else setTimeout(check,200)}; check() },[])
  const onFile=(e:any)=>{ setFile(e.target.files?.[0]??null); setMsg('') }
  const convert=async()=>{
    if(!file){ setMsg('Please choose an image'); return }
    setLoading(true)
    try{
      const bill = await TableParser.parseTableFromImage(file) // Now returns BillDetails
      setBillDetails(bill); // Store bill details in state
      
      // Map BillItem to Product. Assuming Product can take description, quantity, unitPrice, total
      const products = bill.items.map((item, idx) => ({
        id: idx + 1,
        name: item.description, // Assuming 'description' maps to 'name'
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        total: item.total,
      }));

      ProductService.setProducts(products as any)
      navigate('/products')
    }catch(err){
      console.error(err); setMsg('Failed to parse table: '+ (err as any).message); // keep user informed
    }finally{ setLoading(false) }
  }
  return (<div className="container"><div className="bg-white shadow rounded p-6">
    <h1 className="text-2xl font-semibold mb-2">Smart Table Parser</h1>
    <p className="text-sm text-gray-600 mb-2">Uploads are processed with OpenCV table detection and Tesseract OCR.</p>
    <p className="text-sm text-gray-500 mb-2">OpenCV status: <span className={opencvReady? 'text-green-600':'text-yellow-600'}>{opencvReady?'Ready':'Loading...'}</span></p>
    <input type="file" accept="image/*" onChange={onFile} />
    <div className="mt-4 flex items-center gap-4">
      <button onClick={convert} className="px-4 py-2 bg-indigo-600 text-white rounded" disabled={loading}>{loading?'Parsing...':'Parse Table & Convert'}</button>
      {loading && <div className="text-sm text-gray-500">Processing image & OCR...</div>}
    </div>
    {msg && <div className="mt-3 text-sm text-red-600">{msg}</div>}

    {billDetails && ( // Display bill details if available
      <div className="mt-6 p-4 bg-gray-100 rounded">
        <h2 className="text-xl font-semibold mb-2">Extracted Bill Details</h2>
        <p><strong>Date:</strong> {billDetails.date || 'N/A'}</p>
        <p><strong>Total Amount:</strong> {billDetails.totalAmount?.toFixed(2) || 'N/A'}</p>
        {billDetails.items.length > 0 && (
          <div className="mt-4">
            <h3 className="text-lg font-semibold mb-2">Items:</h3>
            <ul className="list-disc list-inside">
              {billDetails.items.map((item, index) => (
                <li key={index}>
                  {item.description} (Qty: {item.quantity}, Unit Price: {item.unitPrice?.toFixed(2)}, Total: {item.total?.toFixed(2)})
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    )}
  </div></div>)
}
