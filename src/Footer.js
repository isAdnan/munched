import localFont from "next/font/local";

const helvetica = localFont({
  src: "../public/fonts/helvetica/helvetica-light.ttf",
});

const Footer = () => {
  return (
    <footer className="footer h-[100vh] relative p-24">
      <div className="grid absolute top-[20%] text-[33px] ">
        <a>Home</a>
        <a>About</a>
        <a>How It Work</a>
        <a>Visit / Contact</a>
      </div>

      <div className={` flex gap-30  absolute top-[50%]  ${helvetica.className}`}>
        <div>
          <h1 className="text-[28px]">SOCIAL</h1>
          <div className="grid">
            <a>Instagram</a>
            <a>Youtube</a>
            <a>X</a>
          </div>
        </div>
        <div>
          <h1 className="text-[28px]">INQUIRIES</h1>
          <div className="grid">
            <a>hello@munched.com</a>
          </div>
        </div>
        <div>
          <h1 className="text-[28px]">LOCATION</h1>
          <div className="grid">
            <a>No. 12, 3rd Floor – Unit 4 <br />
               6th Main Rd, Indiranagar 2nd Stage <br /> 
               Bengaluru – 560038, India</a>
          </div>
        </div>
      </div>


      <div className="absolute bottom-0 left-0 w-full p-8">
        <p>© 2025 Munched. All rights reserved.</p>
        <img src="/munched.png" className="w-full " />

      </div>
    </footer>
  );
}

export default Footer;