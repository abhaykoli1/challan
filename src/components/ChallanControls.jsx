import { Printer } from "lucide-react";
import React from "react";

const ChallanControls = ({ resetTemplate, addItem }) => {
  return (
    <div>
      <div className="bg-white   text-sm print:hidden">
        <div className="border p-4 sticky top-5 min-w-sm">
          <h3 className="font-semibold mb-2">Challan Controls</h3>
          <div className="flex gap-2 mb-3">
            <button
              onClick={addItem}
              className="px-2 py-1 bg-blue-500 text-white rounded"
            >
              Add Row
            </button>
            <button
              onClick={resetTemplate}
              className="px-2 py-1 bg-red-500 text-white rounded"
            >
              Reset
            </button>
          </div>

          <div className="mt-4">
            <button
              onClick={() => window.print()}
              className="
      flex items-center justify-center
      px-4 py-2
     
      text-white font-semibold
      rounded-lg
      w-full
      shadow-md hover:shadow-lg
      transition-all duration-300
      focus:outline-none focus:ring-2  focus:ring-offset-2
    "
            >
              <Printer className="w-5 h-5 mr-2" />
              Print Challan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChallanControls;
