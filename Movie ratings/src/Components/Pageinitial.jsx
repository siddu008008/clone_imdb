import React from 'react'

function Pageinitial({page, handlePrev, handleNext}) {
 
  return (
    <div className="flex items-center justify-center  bg-white text-4xl gap-7">
      <div onClick={handlePrev} className='cursor-pointer font-serif'>&#8592;</div>
      <div className='cursor-pointer  text-black font-mono'>{page}</div>
      <div onClick={handleNext} className='cursor-pointer  bg-white font-serif'>&#8594;</div>
    </div>
  )
}

export default Pageinitial