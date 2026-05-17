import DigitalTwin from '@/components/DigitalTwin';
import CommandCenter from '@/components/CommandCenter';
import { SimulationProvider } from '@/components/SimulationProvider';

export default function Home() {
  return (
    <SimulationProvider>
      <main className="flex h-screen w-full overflow-hidden bg-[#000]">
        {/* Left Side: Virtual Device */}
        <section className="flex-1 min-w-0 relative">
          <DigitalTwin />
        </section>

        {/* Right Side: Control Console */}
        <section className="w-full max-w-[500px] flex-shrink-0">
          <CommandCenter />
        </section>
      </main>
    </SimulationProvider>
  );
}
