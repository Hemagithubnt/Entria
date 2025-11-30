import { Link } from "react-router-dom";
import { IoChatboxOutline } from "react-icons/io5";
import Checkbox from "@mui/material/Checkbox";
import { FaFacebookF, FaPinterestP, FaInstagram } from "react-icons/fa";
import { AiFillYoutube } from "react-icons/ai";
import { RiTwitterXFill } from "react-icons/ri";

const label = { inputProps: { "aria-label": "Checkbox demo" } };

export default function Footer() {
  return (
    <>
      <footer className="foot py-6 bg-[#1e2129] border-t text-white border-gray-300">
        <hr className="text-gray-500" />
        <div className="footerlast py-10">
          <div className="container">
            <div className="flex items-start justify-between gap-8">
              {/* Part 1 */}
              <div className="part_1 flex flex-col items-start w-[30%] gap-4 group border-r border-gray-800 pl-20">
                <h3 className="text-[30px] font-semibold text-[#f87144]">
                  Entria
                </h3>
                <p className="text-[13px] font-normal w-[200px]">
                  Modern front desk software for small and medium hotels.
                  Streamline operations and delight guests.
                </p>
                <Link to="mailto:sales@yourcompany.com">
                  <p className="text-[12px] font-medium">
                    sales@yourcompany.com
                  </p>
                </Link>
                <h1 className="text-[20px] font-medium text-[#f87144]">
                  (+91) 9876-543-210
                </h1>
                <div className="flex items-center gap-2">
                  <IoChatboxOutline className="text-[40px] text-[#f87144]" />
                  <div>
                    <h3 className="text-[15px] font-bold text-[#fff]">
                      Online Chat
                    </h3>
                    <h3 className="text-[16px] font-bold text-[#fff]">
                      Get Expert Help
                    </h3>
                  </div>
                </div>
              </div>

              {/* Part 2 */}
              <div className="part_2 w-[40%] flex pl-10">
                <div className="part_2_col_1 flex flex-col items-start w-1/2 gap-4 group">
                  <h3 className="text-[15px] font-semibold text-white">
                    Products
                  </h3>
                  <ul>
                    {[
                      "Prices drops",
                      "New Products",
                      "Best Sales",
                      "Contact Us",
                      "Sitemap",
                      "Stores",
                    ].map((item, idx) => (
                      <li
                        key={idx}
                        className="text-[14px] mb-2 hover:translate-x-2 transition-all duration-300 hover:text-red-500 cursor-pointer"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="part_2_col_2 flex flex-col items-start w-1/2 gap-4 group">
                  <h3 className="text-[15px] font-semibold text-white">
                    Our Company
                  </h3>
                  <ul>
                    {[
                      "Delivery",
                      "Legal Notice",
                      "Terms and Conditions of use",
                      "About Us",
                      "Secure Payment",
                      "Login",
                    ].map((item, idx) => (
                      <li
                        key={idx}
                        className="text-[14px] mb-2 hover:translate-x-2 transition-all duration-300 hover:text-red-500 cursor-pointer"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Part 3 */}
              <div className="part_3 flex flex-col items-start w-[30%] gap-4 group">
                <h3 className="text-[15px] font-semibold text-white">
                  Subscribe To Newsletter
                </h3>
                <p className="text-[13px] font-normal w-[220px]">
                  Subscribe to our latest newsletter to get news about special
                  discounts.
                </p>
                <form>
                  <input
                    type="email"
                    placeholder="Your Email Address"
                    className="p-3 border border-gray-700 outline-none w-full rounded-md"
                  />
                  <button className="rounded-md w-[60%] bg-[#f87144] h-10 mt-3 text-white">
                    SUBSCRIBE
                  </button>
                  <p className="mt-2 font-medium text-[13px] flex items-center">
                    <Checkbox {...label} defaultChecked size="small" />
                    I agree to the terms and conditions and the privacy policy
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Bottom Strip */}
      <div className="bottomStrip border-t border-gray-700 py-3 bg-[#1e2129] text-white">
        <div className="container flex items-center justify-between">
          {/* Social Links */}
          <ul className="flex items-center gap-3">
            {[FaFacebookF, AiFillYoutube, FaPinterestP, RiTwitterXFill, FaInstagram].map(
              (Icon, idx) => (
                <li key={idx} className="list-none">
                  <Link
                    to="/"
                    target="_blank"
                    className="w-[35px] h-[35px] rounded-full border border-gray-700 flex items-center justify-center hover:bg-red-500 transition-all"
                  >
                    <Icon className="text-[15px] hover:text-white" />
                  </Link>
                </li>
              )
            )}
          </ul>

          <p className="text-center mb-0">
          © 2025 Entria — All rights reserved

          </p>

          <div className="flex items-center gap-2">
            {/* Replace with imports if needed */}
            <img src="first_payment.png" alt="first_payment" />
            <img src="second_payment.png" alt="second_payment" />
            <img src="third_payment.png" alt="third_payment" />
            <img src="fourth_payment.png" alt="fourth_payment" />
            <img src="fifth_payment.png" alt="fifth_payment" />
          </div>
        </div>
      </div>
    </>
  );
}
