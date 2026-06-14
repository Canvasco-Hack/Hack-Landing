import { Sk } from "@/components/ui/Sk";

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#0F0F0F] flex flex-col items-center justify-center gap-4 px-6">
      <Sk className="h-10 w-48" />
      <Sk className="h-6 w-72" />
      <Sk className="h-64 w-full max-w-3xl" />
    </div>
  );
}
