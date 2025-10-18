import React, { useState } from "react";
import { Trash2 } from "lucide-react";

const ShadeCard = ({
  data,
  updateItem,
  removeItem,
  addItemBelow,
  EditableText,
}) => {
  const [editingCell, setEditingCell] = useState({ row: null, field: null });

  const handleEditStart = (row, field) => {
    setEditingCell({ row, field });
  };

  const handleEditEnd = () => {
    setEditingCell({ row: null, field: null });
  };

  const totalQty = data.items.reduce(
    (sum, item) => sum + Number(item.qty || 0),
    0
  );

  return (
    <div className="overflow-x-auto mt-1 relative">
      <table className="w-full border border-collapse text-center text-sm relative">
        <thead>
          <tr className="font-semibold !text-[12px]">
            <th className="border px-1 w-10">S. No</th>
            <th className="border px-1 w-28">COUNT</th>
            <th className="border px-1">TYPE</th>
            <th className="border px-1">CLR</th>
            <th className="border px-1">SHADE NAME</th>
            <th className="border px-1 w-28">QTY (KGS)</th>
          </tr>
        </thead>

        <tbody className="text-center relative !text-[12px]">
          {data.items.map((it, idx) => (
            <tr key={it.id || idx} className="group relative transition">
              <td className="border !min-w-12">{idx + 1}</td>

              {/* COUNT */}
              <td
                className="border !min-w-28 py-[1px] cursor-pointer"
                onClick={() => handleEditStart(idx, "count")}
              >
                {editingCell.row === idx && editingCell.field === "count" ? (
                  <select
                    autoFocus
                    onBlur={handleEditEnd}
                    className="w-full border-none text-center px-1 !text-[12px] outline-none bg-transparent"
                    value={it.count}
                    onChange={(e) => updateItem(idx, "count", e.target.value)}
                  >
                    <option value="">Select</option>
                    {["20-30", "12-18"].map((num) => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span>{it.count || "-"}</span>
                )}
              </td>

              {/* TYPE */}
              <td
                className="border min-w-48 cursor-pointer"
                onClick={() => handleEditStart(idx, "type")}
              >
                {editingCell.row === idx && editingCell.field === "type" ? (
                  <input
                    autoFocus
                    onBlur={handleEditEnd}
                    className="w-full text-center border-none px-1 !text-[12px] outline-none bg-transparent"
                    value={it.type}
                    onChange={(e) => updateItem(idx, "type", e.target.value)}
                  />
                ) : (
                  <span>{it.type || "-"}</span>
                )}
              </td>

              {/* CLR */}
              <td
                className="border !min-w-20 cursor-pointer"
                onClick={() => handleEditStart(idx, "clr")}
              >
                {editingCell.row === idx && editingCell.field === "clr" ? (
                  <select
                    autoFocus
                    onBlur={handleEditEnd}
                    className="w-full border-none text-center px-1 !text-[12px] outline-none bg-transparent"
                    value={it.clr}
                    onChange={(e) => updateItem(idx, "clr", e.target.value)}
                  >
                    <option value="">Select</option>
                    {["1CLR", "2CLR", "3CLR"].map((num) => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span>{it.clr || "-"}</span>
                )}
              </td>

              {/* SHADE NAME */}
              <td
                className="border cursor-pointer"
                onClick={() => handleEditStart(idx, "shade")}
              >
                {editingCell.row === idx && editingCell.field === "shade" ? (
                  <input
                    autoFocus
                    onBlur={handleEditEnd}
                    className="w-full border-none text-center px-1 !text-[12px] outline-none bg-transparent"
                    value={it.shade}
                    onChange={(e) => updateItem(idx, "shade", e.target.value)}
                  />
                ) : (
                  <span>{it.shade || "-"}</span>
                )}
              </td>

              {/* QTY */}
              <td
                className="border min-w-28 cursor-pointer"
                onClick={() => handleEditStart(idx, "qty")}
              >
                {editingCell.row === idx && editingCell.field === "qty" ? (
                  <input
                    type="number"
                    autoFocus
                    onBlur={handleEditEnd}
                    className="w-full border-none text-center px-1 !text-[12px] outline-none bg-transparent"
                    value={it.qty}
                    onChange={(e) => updateItem(idx, "qty", e.target.value)}
                  />
                ) : (
                  <span>{it.qty || "-"}</span>
                )}
              </td>

              {/* ACTION */}
              <td className="border-none relative">
                <div className="absolute right-[0] top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col gap-1">
                  <div
                    onClick={() => removeItem(idx)}
                    className="text-red-500 rounded-full p-1 cursor-pointer"
                    title="Delete Row"
                  >
                    <Trash2 size={14} />
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>

        <tfoot>
          <tr className="font-semibold !text-[12px]">
            <td colSpan={5} className="border text-right px-1">
              Total
            </td>
            <td className="border text-center !text-[12px]">
              {totalQty.toFixed(3)}
            </td>
          </tr>
        </tfoot>
      </table>

      <div className="mt-2 font-medium flex justify-between !text-[12px]">
        <div className="flex items-center gap-1">
          <p className="font-semibold !text-[12px] underline uppercase">
            Comment:
          </p>
          <p className="font-medium !text-[12px]">
            <EditableText field="comment" />
          </p>
        </div>

        <div className="w-96">
          <p className="font-semibold !text-[12px]">
            GROSS WEIGHT: <EditableText field="grossWeight" />
          </p>
        </div>
      </div>
    </div>
  );
};

export default ShadeCard;
