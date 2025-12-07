import { Product } from '../types'
let products: Product[] = []
const ProductService = { setProducts(list: Product[]){ products = list }, getProducts():Product[]{ return products }, getProduct(id:number){ return products.find(p=>p.id===id) } }
export default ProductService
