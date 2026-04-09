"use client";

import { useState } from "react";
import { DashboardLayout } from "./dashboardLayout";
import { DashboardView } from "./dashboardView";
import { ProductsView } from "./views/ProductsView";
import { OrdersView } from "./views/OrdersView";
import { SalesView } from "./views/SalesView";
import { CustomersView } from "./views/CustomersView";
import { ShippingView } from "./views/ShippingView";
import { SettingsView } from "./views/SettingsView";

export default function EcommerceDashboardDemo() {
    const [currentView, setCurrentView] = useState("Dashboard");

    const renderContent = () => {
        switch (currentView) {
            case "Dashboard":
                return <DashboardView />;
            case "Products":
                return <ProductsView />;
            case "Orders":
                return <OrdersView />;
            case "Sales Analytics":
                return <SalesView />;
            case "Customers":
                return <CustomersView />;
            case "Shipping":
                return <ShippingView />;
            case "Settings":
                return <SettingsView />;
            default:
                return <DashboardView />;
        }
    };

    return (
        <DashboardLayout onNavigate={setCurrentView} currentView={currentView}>
            {renderContent()}
        </DashboardLayout>
    );
}
