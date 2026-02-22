import PageLoadPlaceholder from "@/components/PageLoadPlaceholder";
import React, { Suspense } from "react";
import InvoiceComponent from "./InvoiceComponent";

export default function UsersPage() {
  return (
    <div>
      <Suspense fallback={<PageLoadPlaceholder />}>
        <InvoiceComponent />
      </Suspense>
    </div>
  );
}
