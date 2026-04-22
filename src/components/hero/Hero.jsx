import logo from "../../assets/asd.png"

function Hero() {
  return (
    <div className='flex container items-center justify-between h-[650px]'>
      <div>
        <h2 className='text-[#083E9E] text-[30px] w-[450px] mb-[35px] josefin font-[600] '>Estimate your investment growth over time</h2>

        <img src={logo} alt="icon"/>
      </div>

      <div className="mt-[70px]">
        <p className="text-[#4A5568] font-[700] josefin text-[24px] mb-[11px]">Amount to lock</p>

        <input type="text" placeholder="2500" className="w-[420px] h-[44px] p-[30px] bg-[#0088CC14] mb-[33px] rounded-[4px]"/>

        <p className="text-[#4A5568] font-[700] josefin text-[24px] mb-[11px]">Duration</p>

        <input type="text" placeholder="Select Duration of Lock" className="w-[420px] h-[44px] p-[30px] bg-[#0088CC14] mb-[33px] rounded-[4px] "/>

        <p className="text-[#4A5568] font-[700] josefin text-[24px] mb-[11px]">Payback Date</p>

        <input type="text" placeholder="Select Date" className="w-[420px] h-[44px] p-[30px] bg-[#0088CC14] mb-[33px] rounded-[4px]"/>
      </div>
    </div>
  )
}


export default Hero;