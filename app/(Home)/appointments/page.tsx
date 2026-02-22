import PageLoadPlaceholder from "@/components/PageLoadPlaceholder";
import React, { Suspense } from "react";
import AppointmentsComponent from "./AppointmentsComponent";

export default function AppointmentsPage() {
  return (
    <div>
      <Suspense fallback={<PageLoadPlaceholder />}>
        <AppointmentsComponent />
      </Suspense>
    </div>
  );
}
