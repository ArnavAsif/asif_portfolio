import Link from "next/link";
import React from "react";

// components
import MobileNav from "./MobileNav";
import Nav from "./Nav";


const Header = () => {
  return (
    <header className="py-8 xl:py-12 px-0 xl:px-3 text-white">
      <div className="container mx-auto flex justify-between items-center">
        {/* logo */}
        <Link href="/">
          <h1 className="text-4xl font-semibold">
            Asif<span className="text-second">.</span>
          </h1>
        </Link>

        {/* desktop nav */}

        <div className="hidden xl:flex items-center gap-8">
          <Nav />
          <Link href="/contact">
            <button className="btn btn-accent font-semibold rounded-full">Hire Me</button>
          </Link>
        </div>

        {/* mobile nav */}

        <div className="xl:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

export default Header;
