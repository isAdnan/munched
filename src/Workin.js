import localFont from "next/font/local";

const helvetica = localFont({
  src: '../public/fonts/helvetica/helvetica_condensed.ttf',
});

const helvetica_condensed = localFont({
  src: '../public/fonts/helvetica/helvetica_condensed.ttf',
});


const steps = [
    " Pick Your Snack",
    "Fix It Your Way",
    " Grab a Seat",
    "Munch"
  ]

const Workin = () => {
    return (
        <div className={`h-screen relative @3xs:p-4 md:p-8 text-[1.5rem] ${helvetica_condensed.className}`}>
            <h1 className="absolute right-0 @3xs:p-4 md:p-8">{`(How It Work)`}</h1>
            <div className="grid absolute @3xs:items-center top-20 gap-[100px] @3xs:w-[90%] md:w-[30%] lg:w-[20%] @3xs:h-[50vh] md:h-[70vh]">
                <div className="md:h-[5vh] text-[1rem] lg:text-[1.2rem]">
                {steps.map((text, i) => (
                    <h1 key={i} className="border-b border-[#cccaca73] py-1 "><span className="text-[#494949] font-bold">{`(0${i + 1})`} </span>&nbsp; {text}</h1>   
                ))}
                </div>
                <div className="w-full h-full rounded-tr-[20px] rounded-[4px] rounded-bl-[20px] overflow-hidden group">
                    <img src="/7.jpg" className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105" />
                </div>
            </div>
            <div className="absolute @3xs:top-[75%] md:top-1/2 transform -translate-y-1/2 @3xs:right-[0] md:right-[7%] lg:right-[10%] @3xs:w-full md:w-[55%] p-8">
                <h1 className={`@3xs:text-[1rem]  lg:text-[2rem] xl:text-[2.3rem] 2xl:text-[3.8rem] text-[#000000] mt-8 ${helvetica_condensed.className}`}>
                    It’s a space to walk in, grab a bite, and chill — no pressure, no frills. Whether you're low on cash or just need a place to hang, you're welcome here.
                    <br />
                    <br />
                    Everything’s designed to be easy and casual — from picking your snack to finding a seat. No hassle, just good munch and your time, your way.
                </h1>
            </div>

        </div>
    )
}

export default Workin;