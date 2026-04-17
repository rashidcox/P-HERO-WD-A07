"use client";
import Image from "next/image";
import logo from "../assets/logo.png";
import { BiHomeAlt2 } from "react-icons/bi";
import { RiTimeLine } from "react-icons/ri";
import { FaChartLine } from "react-icons/fa";
import Link from "next/link";
import { usePathname } from "next/navigation";




const Header = () => {
  const path_name = usePathname();
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="flex-1">
        <Link href="/">
          <Image
            src={logo}
            alt="Picture of the author"
            width={150}
            height={100}
          />
        </Link>
      </div>
      <div className="flex-none">
        <ul className="menu menu-horizontal px-1">
          <li>
            <Link className={path_name === "/" ? "bg-[#244D3F] text-white" : ""} href='/'><BiHomeAlt2/>Home </Link>
          </li>
          <li>
            <Link className={path_name === "/timeline" ? "bg-[#244D3F] text-white" : ""}  href='/timeline'><RiTimeLine />Timeline</Link>
          </li>
          <li>
            <Link className={path_name === "/stats" ? "bg-[#244D3F] text-white" : ""} href='/stats'><FaChartLine />stats</Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
