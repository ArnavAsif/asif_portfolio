import { FiDownload } from "react-icons/fi";

// components
import Photo from "@/components/Photo";
import Socials from "@/components/Socials";
import Stats from "@/components/Stats";

const Home = () => {
  return (
    <section className="h-full pb-10">
      <div className="container mx-auto h-full">
        <div className="flex flex-col xl:flex-row items-center justify-between xl:pt-8 xl:pb-20 ">
          {/* text */}
          <div className="text-center xl:text-left order-2 xl:order-none">
            <span className="text-xl">Frontend Developer</span>
            <h1 className="h1 mb-6">
              Hello I'm <br /> <span className="text-second">ARNAV ASIF</span>
            </h1>
            <p className="max-w-[520px] mb-9 text-white/80">
              I'm passionate frontend developer with expertise in building
              responsive, accessible, and high-performance web applications
              using modern technologies. Focused on creating intuitive user
              interfaces with clean code and optimal user experiences across all
              devices.
            </p>
            <div className="flex items-center flex-col xl:flex-row gap-8">
              <button className="border border-second bg-transparent text-second px-5 py-3 rounded-full flex gap-2 items-center text-xl uppercase hover:bg-second hover:text-white hover:transition-all duration-500 ">
                <span>Download CV</span>
                <FiDownload />
              </button>
              <div className="mb-8 xl:mb-0">
                <Socials
                  containerStyles="flex gap-6"
                  iconStyles="w-9 h-9 border border-second rounded-full flex justify-center items-center text-second text-base hover:bg-second hover:text-primary hover:transition-all duration-500"
                />
              </div>
            </div>
          </div>

          {/* photo */}
          <div className="order-1 xl:order-none mb-8 xl:mb-0">
            <Photo />
          </div>
        </div>
      </div>
      <Stats />
    </section>
  );
};

export default Home;
