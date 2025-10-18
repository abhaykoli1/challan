export default function ChallanTopInfo({ EditableText, data }) {
  return (
    <div className="flex justify-between mb-4">
      <div className="w-full space-y-0 !text-[12px]">
        <div className="flex  justify-between">
          <div className="mt-2 w-full">
            <div>
              <b>लूम के स्वामी का नाम:</b>

              <EditableText field="customerName" className="" />
            </div>
            <div>
              <b>पुत्र श्री:</b>

              <EditableText field="customerFather" className="" />
            </div>
            <div className="!text-[12px]">
              <b>निवास:</b>
              <EditableText
                field="customerAddress"
                multiline
                className="w-full"
              />
            </div>
          </div>
          <div className="w-2/4 text-sm">
            <div className="!text-[12px]">
              <b>Issue Date:</b> <EditableText field="date" />
            </div>
            <div className="mt-1  !text-[12px]">
              <b>Weaver GST:</b> <EditableText field="weaverGst" />
            </div>
            <div className="mt-1  !text-[12px]">
              <b>Due Date:</b> <EditableText field="dueDate" />
            </div>
          </div>
        </div>

        <div className="flex justify-between mt-4 gap-4">
          <div className="!text-[12px]">
            <b className="!text-[12px]">Order No:</b>{" "}
            <EditableText field="orderNo" />
          </div>
          <div>
            <b className="!text-[12px]">Job Card:</b>{" "}
            <EditableText field="jobCard" />
          </div>
          <div>
            <b className="!text-[12px]">Challan No:</b>{" "}
            <EditableText field="challanNo" />
          </div>
        </div>
      </div>
    </div>
  );
}
