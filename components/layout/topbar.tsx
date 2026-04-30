import { Bell, Clock, MessageSquare } from 'lucide-react';
import Link from 'next/link';

export function Topbar({ breadcrumb }: { breadcrumb?: { label: string; href?: string }[] }) {
  return (
    <header className="flex h-14 items-center justify-between border-b bg-white px-4">
      <div className="flex items-center gap-2 text-sm">
        {breadcrumb?.map((b, i) => (
          <span key={i} className="flex items-center gap-2">
            {i > 0 && <span className="text-muted-foreground">/</span>}
            {b.href ? (
              <Link href={b.href} className="text-muted-foreground hover:text-foreground">
                {b.label}
              </Link>
            ) : (
              <span className="font-medium">{b.label}</span>
            )}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <button className="relative rounded-md p-2 hover:bg-muted">
          <MessageSquare className="h-5 w-5 text-muted-foreground" />
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-rose-500" />
        </button>
        <button className="rounded-md p-2 hover:bg-muted">
          <Clock className="h-5 w-5 text-muted-foreground" />
        </button>
        <button className="rounded-md p-2 hover:bg-muted">
          <Bell className="h-5 w-5 text-muted-foreground" />
        </button>
        <div className="text-sm">Công ty Active life Global</div>
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-emerald-500 text-sm font-bold text-white">
          V
        </div>
      </div>
    </header>
  );
}
