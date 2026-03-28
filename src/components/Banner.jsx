import Image from 'next/image'
import React from 'react'

const Banner = () => {
  return (
    <div className='flex justify-between items-center  p-30'>
        <div className=''>
            <h1 className='text-6xl font-bold'>Give your child a <br />beautiful future</h1>
            <p className='text-xl m-5'>Buy every toy with flat 50% discount</p>
            <button className='btn btn-primary btn-wide'>Explore Products</button>
        </div>
        <div>
            <Image src={"/assets/hero.png"} alt='Hero Image' width={500} height={500} />
        </div>
    </div>
  )
}

export default Banner