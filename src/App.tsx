/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import EcommerceDashboardDemo from "./components/watermelon/e-commerce-dashboard/demo";

export default function App() {
  return (
    <TooltipProvider>
      <EcommerceDashboardDemo />
      <Toaster />
    </TooltipProvider>
  );
}
