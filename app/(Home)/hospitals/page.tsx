import PageLoadPlaceholder from "@/components/PageLoadPlaceholder";
import React, { Suspense } from "react";
import HospitalComponent from "./HospitalComponent";

export default function HospitalsPage() {
  return (
    <div>
      <Suspense fallback={<PageLoadPlaceholder />}>
        <HospitalComponent />
      </Suspense>
    </div>
  );
}