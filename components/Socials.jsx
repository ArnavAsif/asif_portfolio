import Link from "next/link";
import { FaGithub, FaLinkedinIn, FaFacebookF } from "react-icons/fa";

const socialLinks = [
  { icon: <FaGithub />, path: "" },
  { icon: <FaLinkedinIn />, path: "" },
  { icon: <FaFacebookF />, path: "" },
];

const Socials = ({ containerStyles, iconStyles }) => {
  return (
    <div className={containerStyles}>
      {socialLinks.map((social, index) => {
        return (
          <Link key={index} className={iconStyles} href={social.path}>
            {social.icon}
          </Link>
        );
      })}
    </div>
  );
};

export default Socials;
