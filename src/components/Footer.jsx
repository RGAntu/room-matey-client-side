import React from "react";
import { FaFacebook, FaGithub, FaInstagram } from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="footer sm:footer-horizontal bg-[#000000] text-white p-10">
      <aside>
        <div className="flex gap-2 items-center">
          <img
            className="w-12 h-12 object-cover"
            src="https://i.ibb.co/Mj1XbhD/roommatey-logo.png"
            alt="footer-logo"
          />
          <p className="text-3xl font-bold">Room Matey</p>
        </div>
        <p>
          Copyright © {new Date().getFullYear()} - All right reserved by Room
          Matey.
        </p>
      </aside>
      <aside>
        <nav className="flex flex-col">
          <h6 className="text-xl font-medium mb-3">Legal</h6>
          <Link to="/" className="">
            Terms & Conditions
          </Link>
          <Link to="/" className="">
            Privacy policy
          </Link>
          <Link to="/" className="">
            Contact Details
          </Link>
        </nav>
      </aside>
      <aside>
        <p className="text-xl font-medium">Social</p>
        <div className="flex gap-3">
          <Link className="hover:text-secondary" to="https://www.facebook.com/">
            <FaFacebook size={24} />
          </Link>
          <Link
            className="hover:text-secondary"
            to="https://www.instagram.com/"
          >
            <FaInstagram size={24} />
          </Link>
          <Link className="hover:text-secondary" to="https://github.com/RGAntu">
            <FaGithub size={24} />
          </Link>
        </div>
      </aside>
    </footer>
  );
};

export default Footer;
