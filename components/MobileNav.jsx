"use client";

import { usePathname } from "next/navigation";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "./ui/sheet";
import { CiMenuFries } from "react-icons/ci";
import Link from "next/link";

const links = [
  {
    path: "/",
    name: "home",
  },
  {
    path: "/services",
    name: "services",
  },
  {
    path: "/resume",
    name: "resume",
  },
  {
    path: "/work",
    name: "work",
  },
  {
    path: "/contact",
    name: "contact",
  },
];

const MobileNav = () => {
  const pathname = usePathname();
  return (
    <Sheet>
      <SheetTrigger className="flex justify-center items-center">
        <CiMenuFries className="text-[32px] text-second" />
      </SheetTrigger>
      <SheetContent>
        <SheetTitle className="sr-only">Navigation</SheetTitle>
        {/* logo */}
        <div className="mt-32 mb-20 text-center text-2xl">
          <Link href="/">
            <h1 className="text-4xl font-semibold">
              Asif<span className="text-second">.</span>
            </h1>
          </Link>
        </div>
        {/* navbar */}
        <nav className="flex flex-col justify-center items-center gap-8 capitalize">
          {links.map((link, index) => {
            return (
              <Link
                href={link.path}
                key={index}
                className={`text-xl ${
                  link.path === pathname &&
                  "text-second border-b-2 border-second"
                } hover:text-second transition-all`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
