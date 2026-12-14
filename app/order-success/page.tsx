import type { Metadata } from "next";
import { Suspense } from "react";
import OrderSuccessClient from "./OrderSuccessClient";

export const metadata: Metadata = {
  title: "Order Successful",
  description: "Thank you! Your order has been received.",
  alternates: { canonical: "/order-success" },
  robots: { index: false, follow: false },
};

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={null}>
      <OrderSuccessClient />
    </Suspense>
  );
}
