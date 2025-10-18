import React, { useState } from "react";

const initialData = [
  {
    code: 5107,
    thred: "THRED",
    wool: "WOOL",
    sy: "S.Y.",
    silk1: "SILK",
    silk2: "SILK",
    silk3: "SILK",
    tani: "12/20 COTTON",
    theda: "THEDA COTTON",
    lachhi: "LACHHI COTTON",
    wsm: "WSM",
    values: [0.0, 0.0, 83.34, 0.0, 0.0, 0.0, 9.2, 5.4, 3.3, 0.0],
  },
];

const HSNSection = ({ EditableText }) => {
  const [rows, setRows] = useState(initialData);

  const handleChange = (rowIndex, valIndex, value) => {
    const updated = [...rows];
    updated[rowIndex].values[valIndex] = value;
    setRows(updated);
  };

  return (
    <div className=" text-sm mt-2">
      <p className="text-center text-[12px] mb-1 font-medium">
        गलीचे बनाने के लिए दी गई सामग्री का विस्तृत विवरण
      </p>
      <table className="w-full border border-gray-400 border-collapse text-center text-sm">
        <thead>
          <tr className="font-semibold text-[10px]">
            <th className="border border-black px-1 ">HSN CODE</th>
            <th className="border border-black px-1 ">5107</th>
            <th className="border border-black px-1 ">5007</th>
            <th className="border border-black px-1 ">5107</th>
            <th className="border border-black px-1 ">5006</th>

            <th className="border border-black px-1 ">5205</th>
            <th className="border border-black px-1 ">5205</th>
            <th className="border border-black px-1 ">5205</th>
            {/* <th className="border border-black px-1 ">5205</th> */}
          </tr>
        </thead>
        <tbody>
          <tr className="font-semibold !text-[12px]">
            <td className="border border-black px-1 ">THRED</td>
            <td className="border border-black px-1 ">WOOL</td>
            <td className="border border-black px-1 ">WSM</td>
            <td className="border border-black px-1 ">MOHAIR</td>
            <td className="border border-black px-1 ">SILK</td>
            <td className="border border-black px-1 ">TANI</td>
            <td className="border border-black px-1 ">THEDA</td>
            <td className="border border-black px-1 ">LACHHI</td>
            {/* <td className="border border-black px-1 ">WSM</td> */}
          </tr>
          <tr className="font-medium !text-[12px]">
            <td className="border border-black  ">TYPE</td>
            <td className="border border-black  ">
              <EditableText field="woolType" />
            </td>
            <td className="border border-black  ">
              <EditableText field="wsmType" />
            </td>
            <td className="border border-black  ">
              <EditableText field="mohairType" />
            </td>
            <td className="border border-black  ">
              <EditableText field="silkType" />
            </td>
            <td className="border border-black w-28 ">
              <EditableText field="taniType" />
            </td>
            <td className="border border-black  ">
              <EditableText field="thedaType" />
            </td>
            <td className="border border-black  ">
              <EditableText field="lachhiType" />
            </td>
          </tr>
          <tr className="!text-[12px]">
            {/* <td className="border border-black py-1 font-semibold">QTY</td> */}
            <td className="border border-black ">
              <EditableText field="hsncode" />
            </td>
            <td className="border border-black ">
              <EditableText field="wool" />
            </td>
            <td className="border border-black ">
              <EditableText field="wsm" />
            </td>
            <td className="border border-black ">
              <EditableText field="mohair" />
            </td>
            <td className="border border-black ">
              <EditableText field="silk" />
            </td>

            <td className="border border-black ">
              <EditableText field="tani" />
            </td>
            <td className="border border-black ">
              <EditableText field="theda" />
            </td>
            <td className="border border-black ">
              <EditableText field="lachhi" />
            </td>
          </tr>
        </tbody>
      </table>

      {/* Footer labels */}
      <div className="grid grid-cols-3 mt-1 text-xs font-medium">
        <div className=" pr-2 ">
          Builty No. :
          <EditableText field="builtyNo" />
          <input type="text" className=" outline-none ml-2 w-24" />
        </div>
        <div className=" px-2 py-1">
          Date :
          <EditableText field="builtyDate" />
          <input type="text" className=" outline-none ml-2 w-24" />
        </div>
        <div className="px-2 py-1">
          Transport :{" "}
          <span className="font-semibold !text-[11px]">BY HAND</span>
        </div>
      </div>

      {/* Hindi Declaration Section */}
      <div className="text-xs leading-relaxed  pt-1  border-black">
        <p className="font-medium">शर्तें :-</p>
        <ol className="list-decimal pl-4 ">
          <li className="leading-4 ">
            उपरोक्त सामान मैंने कम्पनी का गलीचा बनाने के लिए बतौर अमानत लिया है
            और कम्पनी के हिदायत के मुताबिक़ गलीचा बनाकर कम्पनी को दूंगा चूंकि यह
            सामान कम्पनी की अमानत है इसलिए किसी दूसरे काम में नहीं लगाऊंगा। यह
            घोषणा करता हूँ कि बाल श्रमिक (18 वर्ष से कम) को कार्य पर लगाना
            कानूनी अपराध है। इसलिए मैं किसी बाल श्रमिक को अपने यहाँ काम पर नहीं
            लगाऊंगा तथा मैं यदि किसी भी रूप में बाल श्रमिक को नियोजित करता हूँ
            तो उसके सम्बन्ध में सारी जिम्मेदारी मेरी स्वयं की होगी तथा मैसर्स
            एस. एन. कपूर एक्सपोर्ट्स का प्रत्यक्ष या अप्रत्यक्ष किसी भी रूप में
            न तो कोई सम्बन्ध होगा न ही उसके लिए उत्तरदायी होंगे।
          </li>
          <li className="pt-[2px]">
            गलीचा निर्धारित तारीख से देर से देने पर कम्पनी जुर्माना काटने की
            अधिकारी है।
          </li>
          <li>
            गलीचा जमा कराते समय उसके साथ बची हुई ऊन वापस जमा कराना जरूरी है। ऊन
            वापस नहीं करने पर बकाया ऊन के पैसे काट लिए जायेंगे।
          </li>
          <li>गलीचा जमा कराते समय उसका नक्शा साथ में जमा कराना जरूरी है।</li>
        </ol>
      </div>
    </div>
  );
};

export default HSNSection;
