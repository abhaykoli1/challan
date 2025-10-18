import React from "react";

const ChallanHeader = ({ EditableText, data }) => {
  return (
    <div>
      <div className="text-center mb-4">
        <div className="flex justify-between -mb-5">
          <div className="font-medium !text-[12px]">GSTIN: {data?.gstin}</div>
        </div>
        <div className="font-semibold !text-[12px] uppercase">
          Job Work Delivery Challan
        </div>
        <h1 className="!text-2xl font-bold tracking-wide">
          <EditableText field="companyName" />
        </h1>
        <div className="!text-[12px] font-semibold tracking-wide">
          2/1 Nagar Nigam Colony, Amber Road, Jaipur | Ph.
          <EditableText field="companyPhone" />
        </div>
      </div>
    </div>
  );
};

export default ChallanHeader;
