  const socialLinks = [
    { text: "Instagram", href: "https://www.instagram.com/cleanbuild.io" },
    { text: "Youtube", href: "https://www.youtube.com/@heiadnan" },
    { text: "Discord", href: "https://discord.gg/" },
    { text: "Github", href: "https://github.com/cleanbuildstudio" },
  ];


const Nav = () => {
  return (
    <div className="sticky top-0 z-50 shadow-md px-24 py-4">
      <div className="flex justify-between items-center">
        <div className="font-bold @3xs:text-[0.5rem] text-lg"></div>
        <nav className="flex gap-8">
          {socialLinks.map(({ text, href }, index) => (
            <a
              key={index}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-block h-[28px] overflow-hidden"
            >
              <span className="block transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
                {text}
              </span>
              <span className="absolute top-full left-0 block transition-transform duration-300 ease-in-out group-hover:-translate-y-[100%]">
                {text}
              </span>
            </a>
          ))}
          {/*  <div
            ref={textRef}
            className={`text-[5rem] flex font-bold text-black ${helveticaRounded.className}`}
            style={{ letterSpacing: "0.06em" }}
          >
          {"Built  to be craved. Designed to last. ".split("").map((char, idx) => {
              const isAnimated = idx === 0 || idx === 8 ; // "S" and "D"
              return (
                <span
                  key={idx}
                  className={`inline-block ${isAnimated ? "rotate" : ""}`}
                  style={{ rotate: isAnimated ? "10deg" : "0deg" }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>

              );
            })}   
            
          </div> */}
        </nav>
      </div>
    </div>
  );
};

export default Nav;
