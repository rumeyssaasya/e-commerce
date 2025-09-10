import React from 'react'

function ProductDetail() {

    const {id} = useParams();
    console.log(id);
    
  return (
    <div>ProductDetail</div>
  )
}

export default ProductDetail