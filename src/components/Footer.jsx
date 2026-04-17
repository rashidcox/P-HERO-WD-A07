import Image from "next/image";
import logo from "../assets/logo-xl.png";
import instagram from "../assets/instagram.png";
import facebook from "../assets/facebook.png";
import x from "../assets/twitter.png";

const Footer = () => {
  return (
    <footer className="footer text-white footer-horizontal footer-center bg-[#244D3F] text-base-content rounded p-10">
      <div>
        <Image src={logo} alt="Picture of the author" width={412} height={61} />
        <p className="text-sm">
          Your personal shelf of meaningful connections. Browse, tend, and
          nurture the relationships that matter most.
        </p>
      </div>

      <nav>
        <h1>Social Link</h1>
        <div className="grid grid-flow-col gap-4">
          <div>
            <Image src={instagram} alt="Instagram"/>
          </div>
          <div>
            <Image src={facebook} alt="Instagram"/>
          </div>
          <div>
            <Image src={x} alt="Instagram"/>
          </div>
        </div>
      </nav>
      <div className="container flex justify-between">
        <p>
          Copyright © {new Date().getFullYear()} KeenKeeper. All rights reserved.
        </p>
        <nav>
            <div className="flex gap-8">
                <span>Privacy Policy</span>
                <span>Terms of Service</span>
                <span>Cookies</span>
            </div>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
