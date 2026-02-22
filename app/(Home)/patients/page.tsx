import PageLoadPlaceholder from "@/components/PageLoadPlaceholder";
import React, { Suspense } from "react";
import PatientComponent from "./PatientComponent";

export default function UsersPage() {
  return (
    <div>
      <Suspense fallback={<PageLoadPlaceholder />}>
        <PatientComponent />
      </Suspense>
    </div>
  );
}
