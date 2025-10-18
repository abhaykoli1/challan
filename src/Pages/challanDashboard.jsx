import { Printer, Trash2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import HSNSection from "../components/HSNSection";
import ShadeCard from "../components/ShadeCard";
import DesignTable from "../components/DesignTable";
import FooterNote from "../components/FooterNote";
import ChallanHeader from "../components/ChallanHeader";
import ChallanControls from "../components/ChallanControls";
import ChallanTopInfo from "../components/ChallanTopInfo";

const defaultData = {
  companyName: "OM PRAKASH CARPETS",
  companyPhone: "9413348819",
  gstin: "08ADRPK6408J1Z3",

  orderNo: "",
  jobCard: "",
  challanNo: "",

  customerName: "",
  customerFather: "",
  customerAddress: "",
  date: new Date().toLocaleDateString(),
  weaverGst: "",

  // above one
  borano: "",
  quality: "",
  design: "",
  matching: "",
  size: "",
  pcs: "",
  area: "",

  //  lower one
  hsncode: "",
  wool: "",
  woolType: "",

  wsm: "",
  wsmType: "",

  mohair: "",
  mohairType: "",

  silk: "",
  silkType: "",

  tani: "",
  taniType: "",

  theda: "",
  thedaType: "",

  lachhi: "",
  lachhiType: "",
  //
  builtyNo: "",
  builtyDate: "",

  comment: "",
  grossWeight: "",

  items: [
    {
      id: 1,
      count: 0,
      type: "",
      clr: 0,
      shade: "",
      qty: 0,
    },
  ],
};

export default function ChallanApp() {
  const [data, setData] = useState(() => {
    try {
      const raw = localStorage.getItem("challanData");
      return raw ? JSON.parse(raw) : defaultData;
    } catch {
      return defaultData;
    }
  });

  const [editingField, setEditingField] = useState(null);

  useEffect(() => {
    localStorage.setItem("challanData", JSON.stringify(data));
  }, [data]);

  const handleEdit = (key) => setEditingField(key);
  const handleBlur = () => setEditingField(null);
  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleBlur();
  };

  // const updateField = (key, value) => setData((d) => ({ ...d, [key]: value }));
  const updateField = (key, value) =>
    setData((d) => {
      let newData = { ...d, [key]: value };

      // 🧮 Auto-calculate area if size is entered
      if (key === "size") {
        const match = value.match(/(\d+(\.\d+)?)\s*[xX*]\s*(\d+(\.\d+)?)/);
        if (match) {
          const width = parseFloat(match[1]);
          const height = parseFloat(match[3]);
          const area = (width * height).toFixed(2);
          newData.area = area;
        } else {
          newData.area = "";
        }
      }

      // 🆕 Automatically prefix borano with "SNK/25-26/"
      if (key === "borano") {
        // only apply if "To" exists but not followed by SNK/25-26/
        newData[key] = value.replace(
          /\bTo(?!\s*SNK\/25-26\/)/gi,
          "To SNK/25-26/"
        );
      }

      return newData;
    });

  const addItem = () =>
    setData((d) => ({
      ...d,
      items: [
        ...d.items,
        { id: Date.now(), count: 0, type: "", clr: 0, shade: "", qty: null },
      ],
    }));

  const updateItem = (idx, field, value) =>
    setData((d) => {
      const items = d.items.map((it, i) =>
        i === idx ? { ...it, [field]: value } : it
      );
      return { ...d, items };
    });

  const removeItem = (idx) =>
    setData((d) => ({ ...d, items: d.items.filter((_, i) => i !== idx) }));

  const addItemBelow = (index) => {
    setData((d) => {
      const newItem = {
        id: Date.now(),
        count: 0,
        type: "",
        clr: 0,
        shade: "",
        qty: 0,
      };
      const newItems = [...d.items];
      newItems.splice(index + 1, 0, newItem);
      return { ...d, items: newItems };
    });
  };
  const resetTemplate = () => {
    if (!window.confirm("Reset challan to default template?")) return;
    setData(defaultData);
    localStorage.removeItem("challanData");
  };

  const totalQty = data.items.reduce((s, it) => s + Number(it.qty || 0), 0);

  const EditableText = ({ field, className = "", multiline = false }) => {
    const value = data[field];
    const isEditing = editingField === field;

    // 🗓 Detect if this field should use special input types
    const isDateField =
      field === "date" || field === "dueDate" || field === "builtyDate";
    const isSelectField = field === "quality";

    // 🧾 Define dropdown options for specific fields
    const options = {
      quality: [
        "5x5",
        "6x4",
        "6x6",
        "7x7",
        "8x8",
        "9x9",
        "10x10",
        "11x11",
        "12x12",
        "13x13",
        "14x14",
      ],
    };

    return isEditing ? (
      isDateField ? (
        <input
          type="date"
          className={`border px-1 w-fit !text-[12px] outline-none bg-transparent ${className}`}
          value={value || ""}
          onChange={(e) => updateField(field, e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyPress}
          autoFocus
        />
      ) : isSelectField ? (
        <select
          className={`border px-1 !text-[12px] outline-none bg-transparent ${className}`}
          value={value || ""}
          onChange={(e) => updateField(field, e.target.value)}
          onBlur={handleBlur}
          autoFocus
        >
          <option value="">Select Quality</option>
          {options[field].map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      ) : multiline ? (
        <textarea
          className={`border px-1 w-full !text-[12px] outline-none bg-transparent ${className}`}
          value={value}
          onChange={(e) => updateField(field, e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyPress}
          autoFocus
          rows={2}
        />
      ) : (
        <input
          className={`px-1 !text-[12px] outline-none bg-transparent border-none ${className}`}
          value={value}
          onChange={(e) => updateField(field, e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyPress}
          autoFocus
        />
      )
    ) : (
      <span
        onClick={() => handleEdit(field)}
        className="cursor-pointer hover:bg-yellow-50 "
      >
        {value || "—"}
      </span>
    );
  };

  return (
    <div className="p-5 w-screen h-screen font-sans ">
      <div className="flex flex-row gap-5 pb-5">
        {/* Preview */}
        <div className="bg-white  w-[100%]   ">
          <div
            className="
            border
            px-2

     pt-2
            pb-2
    w-[220mm] 
    min-h-[285mm] 
    mx-auto 
    bg-white 
    shadow 
    print:w-[200mm] 
    print:shadow-none 
    print:p-[mm]

  "
          >
            {/* Header */}
            <ChallanHeader EditableText={EditableText} data={data} />

            {/* Top Row */}
            <ChallanTopInfo EditableText={EditableText} data={data} />
            
            {/* Product Details Table */}
            <DesignTable EditableText={EditableText} data={data} />

            {/* Hsn */}
            <HSNSection EditableText={EditableText} />

            <ShadeCard
              data={data}
              EditableText={EditableText}
              updateItem={updateItem}
              removeItem={removeItem}
              addItemBelow={addItemBelow}
            />

            <FooterNote data={data} />
          </div>
        </div>

        {/* Controls */}
        <ChallanControls resetTemplate={resetTemplate} addItem={addItem} />
      </div>
    </div>
  );
}
