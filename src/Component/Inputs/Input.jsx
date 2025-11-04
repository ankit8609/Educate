import React from 'react'

const Input = (props) => {
  return (
    <>
   <div className='flex flex-col'>
     <label className="block font-medium mb-1">{props?.label}</label>
    <input
          type={props?.value}
          name={props?.name}
          value={props?.value}
          onChange={props?.onChange}
          className="w-full border border-gray-300 p-2 rounded"
          placeholder={props?.placeholder}
          required={props?.required}
        />
   </div>
    </>
  )
}

export default Input