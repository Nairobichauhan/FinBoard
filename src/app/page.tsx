// "use client";
// import AddWidgetCard from "@/components/AddWidgetModal";
// import LoginForm from "./(auth)/login/page";


// export default function Dashboard() {

//   return (
//     <main className="p-6">
//       <LoginForm />
//       <AddWidgetCard />
     
//     </main>
//   );
// }

// src/app/page.tsx
import Link from "next/link";
import { Button } from "@/components/ui/button"; // Assuming shadcn/ui
import { ArrowRight, BarChart3, ShieldCheck, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      {/* Simple Navigation Header */}
      <header className="px-6 py-4 flex justify-between items-center border-b border-gray-800">
        <div className="flex items-center gap-2 font-bold text-xl">
          <BarChart3 className="text-green-400" />
          <span>FinBoard</span>
        </div>
        <div className="space-x-4">
          <Link href="/login">
            <Button variant="ghost" className="text-gray-300 hover:text-white">Log in</Button>
          </Link>
          <Link href="/signup">
            <Button className="bg-green-500 hover:bg-green-600">Get Started</Button>
          </Link>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Take Control of Your <span className="text-green-400">Finance</span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl mb-10">
          Real-time monitoring, customizable widgets, and secure data integration. 
          The ultimate dashboard for modern investors.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/signup">
            <Button size="lg" className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-lg px-8 py-6">
              Build Your Dashboard <ArrowRight className="ml-2" />
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline" className="w-full sm:w-auto border-gray-700 text-lg px-8 py-6">
              View Live Demo
            </Button>
          </Link>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 text-left">
          <Feature icon={<Zap className="text-yellow-400" />} title="Real-time Data" desc="Live updates from global financial markets via WebSockets." />
          <Feature icon={<ShieldCheck className="text-blue-400" />} title="Bank-grade Security" desc="Your data is encrypted and stays only where you want it." />
          <Feature icon={<BarChart3 className="text-green-400" />} title="Modular Widgets" desc="Drag, drop, and resize widgets to build your perfect view." />
        </div>
      </main>
    </div>
  );
}

function Feature({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="p-6 rounded-2xl bg-gray-900 border border-gray-800">
      <div className="mb-4">{icon}</div>
      <h3 className="font-bold mb-2">{title}</h3>
      <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
    </div>
  );
}

