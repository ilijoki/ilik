export default function Hero() {
  return (
    <section className="relative min-h-[400px] md:min-h-[820px] bg-koffee-purple rounded-3xl p-2 md:p-4 pt-20 md:pt-36 flex flex-col items-center overflow-hidden">
      {/* Hero Content */}
      <div className="relative w-full max-w-[930px] h-[300px] md:h-[609px] flex items-center justify-center">
        {/* Coffee Image 1 - rotated */}
        <div className="absolute left-[20%] md:left-[241px] top-[-10px] md:top-[-1px] w-[120px] md:w-[280px] h-[90px] md:h-[205px] -rotate-[10deg] z-10">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/829fbfb222694c259e0cce9241b0ebb5b429ad7c?width=560"
            alt="Coffee"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Coffee Image 2 - large rotated */}
        <div className="absolute left-[15%] md:left-[198px] top-[60px] md:top-[162px] w-[180px] md:w-[432px] h-[320px] md:h-[766px] -rotate-[11deg] z-0">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/a04220a3f2e1dc7dbf70aab2751eabbfb69c0fd0?width=864"
            alt="Large Coffee"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Roasted Goodness Badge */}
        <div className="absolute right-[10%] md:right-[154px] top-[80px] md:top-[168px] w-[80px] md:w-[150px] h-[80px] md:h-[150px] rotate-[14deg] z-20">
          <div className="w-full h-full rounded-full bg-koffee-magenta flex items-center justify-center relative">
            <div className="text-center">
              <div className="text-koffee-purple font-inter text-[10px] md:text-[22px] font-black leading-[10px] md:leading-[22px] tracking-[-0.2px] md:tracking-[-0.44px]">
                Roasted
              </div>
              <div className="text-koffee-purple font-inter text-[10px] md:text-[22px] font-black leading-[10px] md:leading-[22px] tracking-[-0.2px] md:tracking-[-0.44px]">
                Goodness
              </div>
            </div>
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-koffee-purple"></div>
          </div>
        </div>

        {/* KOFFEE text - first row */}
        <div className="absolute left-[5%] md:left-[97px] top-[30px] md:top-[81px] flex items-center z-30">
          <span className="text-white font-archivo text-[60px] md:text-[175px] font-semibold leading-[65px] md:leading-[190px] tracking-[-2px] md:tracking-[-7px]">
            K
          </span>
          <span className="text-white font-archivo text-[60px] md:text-[175px] font-semibold leading-[65px] md:leading-[190px] tracking-[-2px] md:tracking-[-7px] ml-[8px] md:ml-[32px]">
            O
          </span>
          <span className="text-white font-archivo text-[60px] md:text-[175px] font-semibold leading-[65px] md:leading-[190px] tracking-[-2px] md:tracking-[-7px] ml-[6px] md:ml-[25px]">
            F
          </span>
          <span className="text-white font-archivo text-[60px] md:text-[175px] font-semibold leading-[65px] md:leading-[190px] tracking-[-2px] md:tracking-[-7px] ml-[2px] md:ml-[4px]">
            F
          </span>
          <span className="text-white font-archivo text-[60px] md:text-[175px] font-semibold leading-[65px] md:leading-[190px] tracking-[-2px] md:tracking-[-7px] ml-[2px] md:ml-[3px]">
            E
          </span>
          <span className="text-white font-archivo text-[60px] md:text-[175px] font-semibold leading-[65px] md:leading-[190px] tracking-[-2px] md:tracking-[-7px] ml-[2px] md:ml-[3px]">
            E
          </span>
        </div>

        {/* LANE text - second row */}
        <div className="absolute left-[25%] md:left-[178px] top-[100px] md:top-[228px] flex items-center z-30">
          <span className="text-white font-archivo text-[60px] md:text-[175px] font-semibold leading-[65px] md:leading-[190px] tracking-[-2px] md:tracking-[-7px]">
            L
          </span>
          <span className="text-white font-archivo text-[60px] md:text-[175px] font-semibold leading-[65px] md:leading-[190px] tracking-[-2px] md:tracking-[-7px] ml-[2px] md:ml-[6px]">
            A
          </span>
          <span className="text-white font-archivo text-[60px] md:text-[175px] font-semibold leading-[65px] md:leading-[190px] tracking-[-2px] md:tracking-[-7px] ml-[2px] md:ml-[6px]">
            N
          </span>
          <span className="text-white font-archivo text-[60px] md:text-[175px] font-semibold leading-[65px] md:leading-[190px] tracking-[-2px] md:tracking-[-7px] ml-[8px] md:ml-[35px]">
            E
          </span>
        </div>
      </div>
    </section>
  );
}
