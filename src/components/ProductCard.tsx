'use client'

const ProductCard = ({ product }: { product: any }) => {
  return (
    <div className='border p-4'>
      <p>{product.name}</p>
      <p>Rp {product.price.toLocaleString()}</p>
    </div>
  )
}

export default ProductCard