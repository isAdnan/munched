import localFont from "next/font/local";

const helvetica_condensed = localFont({
  src: '../public/fonts/helvetica/helvetica_condensed.ttf',
});

const About = () => {
  return (
    <div className={`h-[120vh] relative ${helvetica_condensed.className}`}>
      
    <div className="@3xs:grid md:flex w-full h-full @3xs:p-4 md:p-8 gap-4">
        
        <div className="grid md:grid-rows-5 @3xs:w-full md:w-[40%] h-full ">
        <div className="row-span-3  w-full h-full overflow-hidden group">
          <img
            src="/13.jpg"
            className="rounded-[3px] w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
          />
        </div>
          <div className=" xl:text-[2.8rem] text-bold 2xl:text-[1.5rem] p-4 w-[80%] ">
            <p>Munched is a self-service food spot built for the everyday hustle. Grab a quick bite, fix it your way, and chill — no pressure, no wait, no extra cost. Whether you’re low on time or cash, we keep it casual, affordable, and always open for a break.</p>
          </div>
        </div>

        <div className="grid items-end md:grid-rows-5 @3xs:w-full md:w-full md:flex-1">
          
          <div className="row-span-5 w-full h-full overflow-hidden group">
            <img
              src="/6.jpg"
              className="w-full rounded-[3px] h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
            />
          </div>
          
        </div>

      </div>
    </div>
  );
};

export default About;
