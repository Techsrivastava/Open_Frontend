import {
  DiscordLogoIcon,
  FigmaLogoIcon,
  FramerLogoIcon,
  GitHubLogoIcon,
  InstagramLogoIcon,
  LinkedInLogoIcon,
  NotionLogoIcon,
  SketchLogoIcon,
  TwitterLogoIcon,
  VercelLogoIcon,
} from "@radix-ui/react-icons";

export const PartnerLogoCarousel = () => {
  const LOGOS = [
    <FigmaLogoIcon key="figma" />,
    <FramerLogoIcon key="framer" />,
    <SketchLogoIcon key="sketch" />,
    <TwitterLogoIcon key="twitter" />,
    <GitHubLogoIcon key="github" />,
    <VercelLogoIcon key="vercel" />,
    <NotionLogoIcon key="notion" />,
    <DiscordLogoIcon key="discord" />,
    <InstagramLogoIcon key="instagram" />,
    <LinkedInLogoIcon key="linkedin" />,
  ];

  return (
    <div className="relative m-auto w-full max-w-[1200px] overflow-hidden bg-white">
      {/* Gradient Shadow Effect */}
      <div className="absolute left-0 top-0 z-10 h-full w-[50px] bg-gradient-to-r from-white via-transparent to-transparent"></div>
      <div className="absolute right-0 top-0 z-10 h-full w-[50px] bg-gradient-to-l from-white via-transparent to-transparent"></div>

      {/* Scrolling Container */}
      <div className="logo-slider flex w-max animate-marquee">
        {[...LOGOS, ...LOGOS].map((logo, index) => (
          <div
            className="slide flex w-[100px] md:w-[125px] md:h-24 items-center justify-center p-2"
            key={index}
          >
            {logo}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PartnerLogoCarousel;
