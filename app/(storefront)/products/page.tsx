import { Suspense } from "react";
import { ProductsClient } from "./ProductsClient";
import { Skeleton } from "../../../src/shared/components/Skeleton";

export const metadata = { title: "Products · Aloop" };

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-10"><Skeleton className="h-96" /></div>}>
      <ProductsClient />
    </Suspense>
  );
}
