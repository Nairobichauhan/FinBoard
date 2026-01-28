import Navbar from "@/components/dashboard/Navbar";
import Footer from "@/components/dashboard/Footer";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* The Navbar stays at the top */}
      <Navbar />
      
      {/* The actual page content (Charts, Widgets, etc.) */}
      <div className="flex-grow-1">
        {children}
      </div>

      {/* Footer stays at the bottom */}
      <Footer />
    </div>
  );
}