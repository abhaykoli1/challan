import React from "react";

const FooterNote = ({ data }) => {
  return (
    <div className=" mt-3 relative w-full  mx-auto text-sm leading-relaxed">
      <p className="font-medium !text-[12px]">
        <span className="font-bold underline">Note:</span> Job Work for{" "}
        <span className="underline font-bold">S.N. KAPOOR EXPORTS</span> -
        Khawas Ji Ka Bagh, Amer Road, Jaipur Ph. 2672298 - GSTIN:
        08AADFS6912J1ZZ
      </p>

      {/* Left Section */}

      {/* Center Hindi Warning */}
      <p className="text-center !text-[13px]  mt-2  font-medium  py-2">
        कोई भी अधूरा ग़लीचा वापस जमा करने पर कोई भुगतान नहीं होगा।
      </p>
      <p className="text-center !text-[13px]   mb-6 font-semibold -mt-3">
        सभी विवादों का न्याय क्षेत्र जयपुर होगा।
      </p>

      <div className="text-right -mt-7 mb-4">
        <p className="text-xs font-semibold">OM PRAKASH CARPETS</p>
        <p className="font-medium"></p>
      </div>

      {/* Bottom Section */}
      <div className="flex justify-between items-end -mt-3">
        {/* Left: Signature */}
        <div>
          <p className="text-xs">लूम के स्वामी के हस्ताक्षर</p>
          <p className="font-medium">{data?.customerName}</p>
        </div>

        {/* Middle: Manager */}
        <div className="text-center">
          <p className="font-medium">Manager</p>
        </div>

        {/* Right: Export Info */}
        <div className="text-right">
          <p className="text-xs mt-1">Dept. Ins</p>
        </div>
      </div>
    </div>
  );
};

export default FooterNote;
