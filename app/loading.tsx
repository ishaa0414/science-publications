import LoadingScreen from "@/components/layout/LoadingScreen";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100]">
      <LoadingScreen />
    </div>
  );
}
