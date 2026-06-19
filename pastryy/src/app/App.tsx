/* MARKER-MAKE-KIT-INVOKED */
import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { LoginPage } from "./components/LoginPage";
import { DashboardPage } from "./components/DashboardPage";
import { SuppliersPage } from "./components/SuppliersPage";
import { PurchasesPage } from "./components/PurchasesPage";
import { ReplenishmentPage } from "./components/ReplenishmentPage";
import { InventoryPage } from "./components/InventoryPage";
import { ProductionPage } from "./components/ProductionPage";
import { TransportPage } from "./components/TransportPage";
import { EventsPage } from "./components/EventsPage";
import { TraceabilityPage } from "./components/TraceabilityPage";
import { ReportsPage } from "./components/ReportsPage";
import { UsersPage } from "./components/UsersPage";
import { SettingsPage } from "./components/SettingsPage";

type Page =
  | "login" | "dashboard" | "suppliers" | "purchases" | "replenishment"
  | "inventory" | "production" | "transport" | "events" | "traceability"
  | "reports" | "users" | "settings";

function PageContent({ page }: { page: Page }) {
  switch (page) {
    case "dashboard": return <DashboardPage />;
    case "suppliers": return <SuppliersPage />;
    case "purchases": return <PurchasesPage />;
    case "replenishment": return <ReplenishmentPage />;
    case "inventory": return <InventoryPage />;
    case "production": return <ProductionPage />;
    case "transport": return <TransportPage />;
    case "events": return <EventsPage />;
    case "traceability": return <TraceabilityPage />;
    case "reports": return <ReportsPage />;
    case "users": return <UsersPage />;
    case "settings": return <SettingsPage />;
    default: return <DashboardPage />;
  }
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");

  if (!loggedIn) {
    return <LoginPage onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <div style={{ background: "#FFF8F2", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
      <Sidebar
        currentPage={currentPage}
        onNavigate={(page) => setCurrentPage(page as Page)}
      />
      <Header currentPage={currentPage} />
      <main style={{ marginLeft: 240, paddingTop: 80, padding: "80px 24px 24px 264px", minHeight: "100vh" }}>
        <PageContent page={currentPage} />
      </main>
    </div>
  );
}
