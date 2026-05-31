/**
 * StatCard - dashboard stat card with icon, label, and count.
 * Used on both User and Admin dashboards.
 */
function StatCard({ icon: Icon, label, count }) {
  return (
    <div className="bg-white rounded-lg border border-zinc-200/70 p-5 hover:border-zinc-350 transition-all duration-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-1">{label}</p>
          <p className="text-2xl font-semibold text-zinc-900 tracking-tight">{count}</p>
        </div>
        <div className="w-10 h-10 rounded border border-zinc-100 bg-zinc-50 flex items-center justify-center text-zinc-500">
          {typeof Icon === 'string' ? (
            <span className="text-xl">{Icon}</span>
          ) : (
            <Icon className="text-lg text-zinc-500" />
          )}
        </div>
      </div>
    </div>
  );
}

export default StatCard;
