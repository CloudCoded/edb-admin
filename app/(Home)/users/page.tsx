import PageLoadPlaceholder from "@/components/PageLoadPlaceholder";
import React, { Suspense } from "react";
import  UsersComponent  from "./UsersComponent";

export default function UsersPage() {
  return (
    <div>
      <Suspense fallback={<PageLoadPlaceholder />}>
        <UsersComponent />
      </Suspense>
    </div>
  );
}
