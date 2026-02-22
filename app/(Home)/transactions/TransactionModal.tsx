import React from "react";
import { InvoiceColumns } from "@/components/table/users-column";
import { Card, CardBody, CardHeader } from "@heroui/react";
import { AppTable } from "@/components/table/data-table";
import { useInvoice } from "@/hooks/invoice";

interface HospitalInvoicesProps {
  invoice: any;
}

const TransactionModal: React.FC<HospitalInvoicesProps> = ({ invoice }) => {
  // Fetch data
  const { response: invoiceData, isPending: isInvoiceLoading } = useInvoice(
    invoice?.invoiceid
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-sm font-medium">{invoice?.hospitalname}</h2>
        <p className="text-xs text-gray-600">{invoice?.sender}'s Invoice</p>
      </div>

      {/* Patient & Visit Info */}
      {isInvoiceLoading ? (
        <p className="text-center">Fetching patient details...</p>
      ) : (
        <>
          {/* <Section title="Visit Info">
            <InfoRow label="Doctor's Name" value={report?.doctorname} />
            <InfoRow label="Visit Date" value={report?.visitdatetime} />
          </Section> */}

          <Section title="Patient Info">
            <div className="flex justify-between w-full">
              <div>
                <InfoRow
                  label="Full Name"
                  value={invoiceData?.patient?.fullname}
                />
                <InfoRow
                  label="Med. Number"
                  value={invoiceData?.patient?.medicalnumber}
                />
                <InfoRow label="Phone" value={invoiceData?.patient?.mobile} />
              </div>
              <div>
                <InfoRow
                  label="DoB"
                  value={invoiceData?.patient?.dateofbirth}
                />
                <InfoRow label="IHI" value={invoiceData?.patient?.ihi} />
                <InfoRow label="Email" value={invoiceData?.email} />
              </div>
            </div>
          </Section>

          <Section title="Diagnosis">
            <p className="text-xs">{invoiceData?.patient?.primarydiagnosis}</p>
          </Section>
        </>
      )}

      {/* Line Items Table */}
      <Card>
        <CardHeader className="font-medium text-[#2E2249] text-sm">
          Line Items
        </CardHeader>
        <CardBody>
          {isInvoiceLoading ? (
            <p className="text-center">Fetching invoice items...</p>
          ) : (
            <AppTable
              columns={InvoiceColumns}
              data={invoiceData?.items ?? []}
            />
          )}
        </CardBody>
      </Card>

      {/* Charges */}
      <div className="flex justify-between items-center text-xs">
        <div>
          <p>Hospital Service Charge</p>
          <p className="font-semibold text-[#2E2249]">Total Amount</p>
        </div>
        <div>
          <p>{invoiceData?.servicefee || "-"}</p>
          <p className="font-semibold">
            {isInvoiceLoading ? "..." : invoiceData?.totalpayable || "-"}
          </p>
        </div>
      </div>
    </div>
  );
};

// ------------------
// Reusable Components
// ------------------

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ title, children }) => (
  <div>
    <p className="text-sm font-semibold">{title}</p>
    <div className="flex justify-between items-center text-xs">{children}</div>
  </div>
);

interface InfoRowProps {
  label: string;
  value?: string | number | null;
}

const InfoRow: React.FC<InfoRowProps> = ({ label, value }) => (
  <p>
    {label}: {value || "-"}
  </p>
);

export default TransactionModal;
