import PageLoadPlaceholder from "@/components/PageLoadPlaceholder";
import React, { Suspense } from "react";
import TransactionComponent from "./TransactionComponent";

export default function UsersPage() {
  return (
    <div>
      <Suspense fallback={<PageLoadPlaceholder />}>
        <TransactionComponent />
      </Suspense>
    </div>
  );
}