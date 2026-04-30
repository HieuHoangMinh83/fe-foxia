'use client';

import { useEffect, useState } from 'react';
import { Endpoints } from '@/lib/api';
import { Topbar } from './topbar';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';
import { cn, formatDate } from '@/lib/utils';

export function InboxShell({ channel, label }: { channel: string; label: string }) {
  const [list, setList] = useState<any[]>([]);
  const [active, setActive] = useState<any>(null);
  const [draft, setDraft] = useState('');

  async function refresh() {
    const d = await Endpoints.conversations.list({ channel, pageSize: 50 }).catch(() => ({ items: [] } as any));
    setList(d.items);
    if (!active && d.items[0]) loadActive(d.items[0].id);
  }
  async function loadActive(id: string) {
    const d = await Endpoints.conversations.detail(id);
    setActive(d);
    Endpoints.conversations.read(id).catch(() => {});
  }
  useEffect(() => { refresh(); /* eslint-disable-next-line */ }, [channel]);

  async function send() {
    if (!active || !draft.trim()) return;
    await Endpoints.conversations.sendMsg(active.id, { body: draft });
    setDraft('');
    loadActive(active.id);
    refresh();
  }

  return (
    <>
      <Topbar breadcrumb={[{ label }]} />
      <div className="flex flex-1 overflow-hidden">
        <aside className="w-72 overflow-y-auto border-r bg-white">
          <div className="border-b p-3 text-sm font-semibold">{label}</div>
          {list.map((c) => (
            <button
              key={c.id}
              onClick={() => loadActive(c.id)}
              className={cn('flex w-full flex-col gap-1 border-b px-3 py-2 text-left hover:bg-orange-50', active?.id === c.id && 'bg-orange-50')}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">{c.customerName ?? 'Khách lạ'}</span>
                {c.unreadCount > 0 && <Badge variant="destructive">{c.unreadCount}</Badge>}
              </div>
              <span className="line-clamp-1 text-xs text-muted-foreground">{c.lastMessageText}</span>
              <span className="text-[10px] text-muted-foreground">{formatDate(c.lastMessageAt)}</span>
            </button>
          ))}
          {list.length === 0 && <div className="p-6 text-center text-sm text-muted-foreground">Chưa có hội thoại</div>}
        </aside>

        <section className="flex flex-1 flex-col bg-muted/20">
          {active ? (
            <>
              <div className="border-b bg-white p-3 text-sm">
                <div className="font-semibold">{active.customerName ?? 'Khách'}</div>
                <div className="text-xs text-muted-foreground">{active.customerPhone} · {active.channel}</div>
              </div>
              <div className="flex-1 space-y-2 overflow-y-auto p-4">
                {active.messages.map((m: any) => (
                  <div key={m.id} className={cn('flex', m.direction === 'OUTBOUND' ? 'justify-end' : 'justify-start')}>
                    <div className={cn('max-w-md rounded-2xl px-3 py-2 text-sm', m.direction === 'OUTBOUND' ? 'bg-foxia-orange text-white' : 'bg-white border')}>
                      <div>{m.body}</div>
                      <div className={cn('mt-1 text-[10px]', m.direction === 'OUTBOUND' ? 'text-white/70' : 'text-muted-foreground')}>{formatDate(m.createdAt)}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 border-t bg-white p-3">
                <Input placeholder="Nhập tin nhắn…" value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} />
                <Button onClick={send} className="bg-foxia-orange hover:bg-foxia-orange-dark"><Send className="h-4 w-4" /></Button>
              </div>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center text-muted-foreground">Chọn hội thoại để xem</div>
          )}
        </section>
      </div>
    </>
  );
}
