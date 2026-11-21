export default function RootLoading() {
  return (
    <div
      className="min-h-screen bg-[#F7F9FC] px-4 sm:px-6 py-16"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="max-w-[1280px] mx-auto space-y-8">
        <div className="space-y-3 max-w-2xl">
          <div className="h-4 w-24 rounded-[10px] bg-[#E2E8F0] animate-pulse" />
          <div className="h-10 w-3/4 rounded-[10px] bg-[#E2E8F0] animate-pulse" />
          <div className="h-5 w-full rounded-[10px] bg-[#E2E8F0] animate-pulse" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-48 rounded-[16px] border border-[#DFE6F0] bg-[#FFFFFF] p-6 animate-pulse" />
          <div className="h-48 rounded-[16px] border border-[#DFE6F0] bg-[#FFFFFF] p-6 animate-pulse" />
          <div className="h-48 rounded-[16px] border border-[#DFE6F0] bg-[#FFFFFF] p-6 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
