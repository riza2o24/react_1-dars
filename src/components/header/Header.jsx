import logo from "../../assets/piggy-png_1_.png"

function Header() {
  return <header className="flex h-[70px] items-center justify-between px-7 py-2 container ">
    <div className="logo">
        <img className="w-[150px]" src={logo} alt="logo" />
    </div>

    <nav>
      <ul className="flex items-center gap-6">
        <li>
          <a className="text-[#083E9E] josefin text-[16px] " href="/about">About</a>
        </li>

        <li>
          <a className="text-[#083E9E] josefin text-[16px] " href="/abute">Stories</a>
        </li>

        <li>
          <a className="text-[#083E9E] josefin text-[16px] " href="/abute">FAQ</a>
        </li>

        <li>
          <a className="text-[#083E9E] josefin text-[16px] " href="/abute">Blog</a>
        </li>

        <li>
          <a className="text-[#083E9E] josefin text-[16px] " href="/abute">Log In</a>
        </li>

        <button className="text-[#083E9E] josefin text-[16px] px-[25px] py-[12px] border border-[#414851] rounded-[4px]">Create a Free Account</button>
      </ul>
    </nav>
  </header>
}


export default Header;