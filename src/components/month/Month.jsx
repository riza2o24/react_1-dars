import logo from "../../assets/qwer.png"

 function Month() {
  return (
    <div className='container  flex items-center h-[500px] '>
      <div className="w-[100%]">
        <p className='text-[#083E9E] text-[30px] font-[600] josefin text-center mb-[20px]'>How does the calculator work</p>

        <div className='flex items-center justify-between '>
          <img src={logo} alt="image" />

          <div>
            <p className='w-[580px] text-[#4A5568] josefin text-[24px] font-[400] mb-[50px]'>Use our "SafeLock" feature to lock funds away so you don't have access until your set date. You also earn over 13% p.a.</p>

            <button className='px-[28px] py-[18px] rounded-[4px] josefin text-[#fff] text-[16px] font-[400] bg-[#30C57B]'>Create a Free Account</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Month