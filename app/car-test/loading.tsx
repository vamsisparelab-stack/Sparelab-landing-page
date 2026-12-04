import { VehicleLoading } from "@/components/LoadingIndicator";

export default function LoadingCarTest() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <div className="relative h-70 sm:h-90 lg:h-105 xl:h-120">
        <VehicleLoading />
      </div>
    </main>
  );
}
