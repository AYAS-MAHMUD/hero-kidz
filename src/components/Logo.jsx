import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Logoo = () => {
  return (
    <div>
        <Link className='flex items-center gap-2' href={"/"}>
            <Image src={"/assets/logo.png"} width={50} height={40}></Image>
            <h2 className='text-2xl font-bold'>Hero Kidz</h2>
        </Link>
    </div>
  )
}

export default Logoo