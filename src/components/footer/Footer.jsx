import logo from '../../assets/piggy-png_1_.png'

function Footer() {
  return (
    <div className='flex justify-between  container bg-[#0088CC0A] h-[360px] '>
      <ul className='mt-[50px]'>
        <img src={logo}  alt="image" />
        <li className=' mt-[30px] josefin   text-[#000000] text-[14px] font-[400] w-[882px]'>PiggyVest (formerly piggybank.ng) is the largest online savings & investing platform in Nigeria. For over 4 years, our customers have saved and invested billions of Naira that they would normally be tempted to spend.</li>


        <li className=' mt-[30px]  josefin  text-[#000000] text-[14px] font-[400]'>Office: Tesmot House, 3 Abdulrahman Okene Close, off Ligali Ayorinde Street, Victoria Island, Lagos.0700 933 933 933 (Mon-Fri from 9am-5pm) - contact@piggyvest.com</li>

        <li className=' mt-[30px] josefin   text-[#000000] text-[14px] font-[400] '>© 2016 - 2020 PiggyTech Global Limited - RC 1405222</li>

      </ul>

      <div className='flex mt-[60px]  gap-[50px]' >
        <ul>
          <li className=' text-[#000000] text-[16px] font-[600]  mb-[20px] josefin ' >Quick Links</li>

          <li className=' text-[#000000] text-[14px] font-[400]  mt-[8px] josefin ' >AutoSave™</li>

          <li className=' text-[#000000] text-[14px] font-[400]  mt-[8px] josefin ' >PiggyLink</li>

          <li className=' text-[#000000] text-[14px] font-[400]  mt-[8px] josefin ' >Quick Save™</li>

          <li className=' text-[#000000] text-[14px] font-[400]  mt-[8px] josefin ' >SafeLock™</li>

          <li className=' text-[#000000] text-[14px] font-[400]  mt-[8px] josefin ' >Withdrawals & Breaking</li>

          <li className=' text-[#000000] text-[14px] font-[400]  mt-[8px] josefin ' >Salary Management</li>
          
        </ul>

        <ul>
          <li className=' text-[#000000] text-[16px] font-[600]  mb-[20px] josefin ' >Company</li>

          <li className=' text-[#000000] text-[14px] font-[400]  mt-[8px] josefin ' >About</li>

          <li className=' text-[#000000] text-[14px] font-[400]  mt-[8px] josefin ' >FAQ</li>

          <li className=' text-[#000000] text-[14px] font-[400]  mt-[8px] josefin ' >Terms of Use</li>

          <li className=' text-[#000000] text-[14px] font-[400]  mt-[8px] josefin ' >Privacy Policy</li>

        </ul>
      </div>
    </div>
  )
}

export default Footer