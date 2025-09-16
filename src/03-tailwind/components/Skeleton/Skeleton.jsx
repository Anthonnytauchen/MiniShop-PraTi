export default function Skeleton() {
  return (
    // Usamos 'animate-pulse' do Tailwind para o efeito de loading
    <div className="border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800">
      <div className="aspect-square w-full bg-slate-200 dark:bg-slate-700 animate-pulse"></div>
      <div className="p-4">
        <div className="h-10 w-4/5 rounded bg-slate-200 dark:bg-slate-700 animate-pulse mb-4"></div>
        <div className="flex justify-between items-center">
          <div className="h-6 w-1/3 rounded bg-slate-200 dark:bg-slate-700 animate-pulse"></div>
          <div className="h-6 w-1/4 rounded bg-slate-200 dark:bg-slate-700 animate-pulse"></div>
        </div>
        <div className="h-12 w-full rounded-lg bg-slate-200 dark:bg-slate-700 animate-pulse mt-4"></div>
      </div>
    </div>
  );
}