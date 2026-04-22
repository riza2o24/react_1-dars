import logo from "../../assets/2.png"
import logo2 from "../../assets/3.png"

function Work() {
  return (
    <div className=" text-center h-[380px]">
      <h3 className="text-[#083E9E] text-[30px] josefin font-[600] mb-[10px] mt-[100px] ">Over ₦1,000,000,000 securely saved every month</h3>

      <p className="text-[#4A5568] text-[16px] josefin font-[400] mb-[50px] flex items-center justify-center m-auto w-[730px]">
        PiggyVest uses bank-level security measures to keep your data safe.
        PiggyVest users save & invest well over a billion every single month, and they are just getting started.</p>
      
      <button className="px-[19px] py-[17px] mb-[48px] bg-[#144499] josefin text-[16px] text-[#fff] text-[400] rounded-[4px]">Create Account For Free</button>

      <div className="flex items-center justify-center gap-[5px]  ">
          <img src={logo} alt="image" />
          <img src={logo2} alt="image" />
      </div>
    </div>
  )
}

export default Work