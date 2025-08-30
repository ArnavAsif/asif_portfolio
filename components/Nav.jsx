"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
    {
        path: "/",
        name: "home"
    },
    {
        path: "/services",
        name: "services"
    },
    {
        path: "/resume",
        name: "resume"
    },
    {
        path: "/work",
        name: "work"
    },
    {
        path: "/contact",
        name: "contact"
    },
]

const Nav = () => {
   const pathName = usePathname()
    return (
       <nav className="flex gap-8">
        {links.map((link, index)=>{
            return(
                <Link href={link.path} key={index} className={`${link.path === pathName && "text-second border-b-2 border-second "} capitalize font-medium hover:text-second transition-all`}>
                    {link.name}
                </Link>
            )
        })}
       </nav>
    );
};

export default Nav;