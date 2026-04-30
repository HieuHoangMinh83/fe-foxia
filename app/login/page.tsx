'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Endpoints } from '@/lib/api';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@foxia.vn');
  const [password, setPassword] = useState('admin');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setErr('');
    try {
      const { token, user } = await Endpoints.auth.login(email, password);
      document.cookie = `foxia_token=${token}; path=/; max-age=86400`;
      localStorage.setItem('foxia_user', JSON.stringify(user));
      router.push('/trang-chu');
    } catch (e: any) {
      setErr(e.message ?? 'Đăng nhập thất bại');
    } finally { setLoading(false); }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-orange-50 to-orange-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="text-center">
            <div className="text-4xl font-extrabold text-foxia-orange">FOXIA</div>
            <CardTitle className="mt-2 font-normal text-muted-foreground">CRM · Marketing · Sales · Operation</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-4">
            <label className="block">
              <span className="mb-1 block text-sm font-medium">Email</span>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-medium">Mật khẩu</span>
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </label>
            {err && <div className="rounded-md bg-rose-50 p-2 text-sm text-rose-700">{err}</div>}
            <Button type="submit" disabled={loading} className="w-full bg-foxia-orange hover:bg-foxia-orange-dark">
              {loading ? 'Đang đăng nhập…' : 'Đăng nhập'}
            </Button>
            <p className="pt-2 text-xs text-muted-foreground">
              Demo: <code className="rounded bg-muted px-1">admin@foxia.vn</code> / mật khẩu bất kỳ (BE chưa bcrypt — chỉ check email tồn tại).
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
