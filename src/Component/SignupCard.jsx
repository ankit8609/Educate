import React from 'react'

const SignupCard = (props) => {
  return (
    <>
    <div className='animate-bouncy text-[#333] rounded-[12px] gap-[15px] border-gray-200 h-full p-[10px] bg-[white] hover:bg-[#008080] hover:border-[#008080]  hover:text-[#fff]'>
        <img src={props.img} alt="" className='w-[50px]' />
        <p className=' font-bold text-[22px]'>Sign Up as {props.signupAs}</p>
        <p className=''>{props.description}</p>
    </div>
    </>
  )
}

export default SignupCard