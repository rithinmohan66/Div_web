var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

function GOCProfileModal({ onClose }) {
  const biographyContent = [
    "Maj Gen Ravinder Singh Chandel assumed the appointment of GOC 2 Mtn Div on 01 Sep 2025.",
    "He was commissioned into 21 Punjab in Jun 1994. The General Officer is an alumnus of National Defence Academy, Indian Military Academy, Dehradun, Defence Service Staff College, College of Defence Management and National Defence College.",
    "In a military career spanning 31 years, he has the distinction of tenanting key command and staff appointments, both in peace and field. He has commanded his unit 21 PUNJAB on Northern & Western borders. After successful command of an Inf Bn, the General Officer commanded an Inf Bde in the Desert Sector.",
    "He has been an Instructor of National Defence Academy, SSOA at UN Mission in Lebanon, GSO-1, Inf 4 at IHQ of MoD (Army), Col GS (Ops) at HQ 17 Corps, Col MS MS-19 & Col MS Legal at IHQ of MoD (Army), Dy Cdr at HQ 13 Sect RR, Dy GOC at HQ 3 Inf Div, Brig D&A (A) at IHQ of MoD (Army), Dy MS at HQ Central Comd.",
    "The General Officer is married to Mrs Seema Chandel. The couple is blessed with two children, Master Vedvrat and Miss Vratika.",
  ];

  return (
    <div className="p-4 md:p-6">
      {/* Name & Title - Removed "General Officer Commanding" header */}
      <h1 className="text-3xl font-bold text-emerald-900 mb-2 text-center">
        Maj Gen R S Chandel
      </h1>
      <p className="text-2xl text-emerald-700 font-semibold mb-6 text-center whitespace-nowrap">
        General Officer Commanding
      </p>

      {/* Image floated left with text wrapping */}
      <div className="bg-emerald-50 rounded-lg p-6 font-semibold">
        <img
          src="./images/goc_profile.webp"
          alt="Maj Gen R S Chandel"
          className="w-64 h-70 rounded-2xl object-cover border-4 border-emerald-200 shadow-lg float-left mr-6 mb-4"
        />

        <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
          {biographyContent.map((paragraph, idx) => (
            <p key={idx} className="text-xl text-justify">
              {idx + 1}. {paragraph}
            </p>
          ))}
        </div>

        {/* Clear float at end */}
        <div className="clear-both"></div>
      </div>

      {/* Close button shifted to below the content */}
      <div className="flex justify-center mt-6">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </div>
    </div>
  );
}
