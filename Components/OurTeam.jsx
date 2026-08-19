var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

const TeamMemberCard = ({ name, role, imgSrc }) => (
  <div className="relative flex flex-col items-center bg-white rounded-xl p-4 sm:p-5 shadow-lg border-t-4 border-t-emerald-600 border-x border-gray-200 border-b-2 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 w-52 sm:w-60 group overflow-hidden">
    {/* Subtle Background Glow */}
    <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

    <div className="relative z-10 w-40 h-48 sm:w-48 sm:h-56 rounded-lg overflow-hidden border-2 border-emerald-200 shadow-md mb-4 bg-gray-50 flex items-center justify-center group-hover:border-emerald-400 transition-colors">
      {imgSrc ? (
        <img src={imgSrc} alt={name} className="w-full h-full object-cover" />
      ) : (
        <svg className="w-12 h-12 text-emerald-200" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )}
    </div>
    <div className="relative z-10 text-center w-full">
      <h4 className="font-extrabold text-gray-800 leading-tight mb-2 text-sm sm:text-base border-b border-gray-100 pb-2">{name}</h4>
      <p className="text-emerald-700 font-bold text-[10px] sm:text-xs uppercase tracking-widest mt-2">{role}</p>
    </div>
  </div>
);

function OurTeam() {
  const branches = [
    { name: "Col Thomas Sebastian", role: "Col GS", imgSrc: "" },
    { name: "Col V C Reddy", role: "Col A", imgSrc: "" },
    { name: "Col Amit Kumar", role: "Col Q", imgSrc: "" },
    { name: "Col H S Sidhu", role: "Col GS (SD)", imgSrc: "" },
    { name: "Col V C Jha", role: "Col Med", imgSrc: "" },
  ];

  return (
    <div className="relative bg-gradient-to-br from-gray-50 via-white to-emerald-50 rounded-3xl border border-emerald-100 shadow-2xl p-6 sm:p-10 md:p-14 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('../images/mil.webp')] opacity-5 pointer-events-none mix-blend-multiply bg-cover bg-center"></div>
      <div className="absolute top-[-10%] right-[-5%] w-64 h-64 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-80 h-80 bg-emerald-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>

      <div className="relative z-10">

        <div className="flex flex-col items-center">
          {/* Tier 1: GOC */}
          <div className="relative z-10 w-full flex justify-center">
            <TeamMemberCard
              name="Maj Gen R S Chandel"
              role="General Officer Commanding"
              imgSrc="./images/goc_profile.webp"
            />
          </div>

          {/* Connecting Line 1 */}
          <div className="w-1 h-10 sm:h-12 bg-emerald-300 relative z-0"></div>

          {/* Tier 2: Dy GOC */}
          <div className="relative z-10 w-full flex justify-center">
            <TeamMemberCard
              name="Brig Sandeep Singh"
              role="Dy GOC"
              imgSrc=""
            />
          </div>

          {/* Connecting Line 2 */}
          <div className="w-1 h-10 sm:h-12 bg-emerald-300 relative z-0"></div>

          {/* Node before branching */}
          <div className="hidden xl:block w-4 h-4 rounded-full bg-emerald-400 border-4 border-white shadow shadow-emerald-200 z-10 mb-0"></div>

          {/* Tier 3: Branches */}
          <div className="w-full max-w-[1400px] relative mt-4 xl:mt-0">
            {/* Horizontal line for desktop connecting the 5 branches */}
            <div className="hidden xl:block absolute top-0 left-[10%] right-[10%] h-1 bg-emerald-300 z-0"></div>

            <div className="flex flex-wrap xl:flex-nowrap justify-center xl:justify-between w-full gap-8 sm:gap-12 xl:gap-0 relative z-10">
              {branches.map((branch, index) => (
                <div key={index} className="flex flex-col items-center relative group w-auto xl:w-[20%]">
                  {/* Vertical drop line for desktop */}
                  <div className="w-1 h-8 bg-emerald-300 hidden xl:block transition-all duration-300 group-hover:bg-emerald-500"></div>

                  <div className="xl:mt-0 mt-4 h-full">
                    <TeamMemberCard
                      name={branch.name}
                      role={branch.role}
                      imgSrc={branch.imgSrc}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-16 text-center text-emerald-800/60 font-bold text-sm border-t border-emerald-100 pt-6 tracking-widest">
          <p>ANY MISSION, ANYWHERE, ANYTIME</p>
        </div>
      </div>
    </div>
  );
}
