import React from 'react'

const MensProduct = ({mensProduct}) => {
    console.log(mensProduct);
  return (
    <div className='my-[80px]'>
      <div>{mensProduct.name}</div>
      <div>
        <img src={mensProduct.image}></img>
      </div>
    </div>
  )
}

export default MensProduct
