export const metadata = {
  title: "Documentation Hub",
  description: "Access comprehensive documentation for all our products and services.",
  keywords: ["documentation", "guides", "tutorials", "help", "support"],
};

import { Suspense } from "react";
import { LoadingSpinner } from "@/components";
import DocumentationDashboard from "@/section/DocumentationDashboard";

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-gray-900"><LoadingSpinner size="lg" /></div>}>
      <DocumentationDashboard />
    </Suspense>
  );
}