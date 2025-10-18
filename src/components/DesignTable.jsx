import React from "react";

const DesignTable = ({ EditableText, data }) => {
  return (
    <div>
      <p className="text-center !text-[12px] mb-1 font-medium">
        गलीचे बनाने के लिए दिए गए आदेश (ऑर्डर) का विवरण
      </p>
      <table className="w-full border border-gray-400 border-collapse text-center text-sm">
        <thead>
          <tr className="font-semibold !text-[12px]">
            <th className="border  border-black px-1 w-40">BORA No</th>
            <th className="border  border-black px-1">QUALITY</th>
            <th className="border  border-black px-1">DESIGN</th>
            <th className="border  border-black px-1">MATCHING</th>
            <th className="border  border-black px-1">SIZE</th>
            <th className="border  border-black px-1">PCS</th>
            <th className="border  border-black px-1">AREA</th>
          </tr>
        </thead>
        <tbody>
          <tr className="!text-[12px]">
            <td className="border border-black !px-0 py-0">
              SNK/25-26/
              <EditableText field="borano" className="!px-0" />
            </td>
            <td className="border border-black  py-0">
              <EditableText field="quality" />
            </td>
            <td className="border border-black  py-0">
              <EditableText field="design" />
            </td>
            <td className="border border-black  py-0">
              <EditableText field="matching" />
            </td>
            <td className="border border-black  py-0">
              <EditableText field="size" />
            </td>
            <td className="border border-black  py-0">
              <EditableText field="pcs" />
            </td>
            <td className="border border-black  py-0">
              {data.area || "—"} SQ. FT
              {/* <EditableText field="area" />  */}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default DesignTable;
