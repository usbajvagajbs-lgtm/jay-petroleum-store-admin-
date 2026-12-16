import { useState } from 'react';
import { ArrowLeft, Image as ImageIcon, Loader2, LogOut, Package, ShieldCheck, Store } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { useCatalog } from '@/lib/catalog';
import { go } from '@/lib/route';
import Login from '@/pages/Login';
import ProductsAdmin from './ProductsAdmin';
import BrandsAdmin from './BrandsAdmin';
import SiteAdmin from './SiteAdmin';
import AdminsAdmin from './AdminsAdmin';

const TABS = [
  { id: 'products', label: 'Products', icon: Package },
  { id: 'brands', label: 'Brands', icon: Store },
  { id: 'site', label: 'Photos & store info', icon: ImageIcon },
  { id: 'admins', label: 'Admins', icon: ShieldCheck },
] as const;

export default function AdminApp() {
  const { session, isAdmin, loading, signOut } = useAuth();
  const { usingStarterData, error } = useCatalog();
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('products');

  if (loading)
    return <div className="flex min-h-screen items-center justify-center bg-black"><Loader2 className="h-6 w-6 animate-spin text-white/50" /></div>;

  if (!session) return <Login />;

  if (!isAdmin)
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black px-6 text-center text-white">
        <h1 className="text-2xl font-bold">No admin access</h1>
        <p className="max-w-sm text-white/60">{session.user.email} is not an admin. Ask an existing admin to add your email.</p>
        <div className="flex gap-2">
          <button className="admin-btn" onClick={() => go('/')}>Back to website</button>
          <button className="admin-btn" onClick={() => void signOut()}>Sign out</button>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-3">
          <div className="min-w-0">
            <p className="font-bold tracking-tight">Admin panel</p>
            <p className="truncate text-xs text-white/45">{session.user.email}</p>
          </div>
          <div className="flex gap-2">
            <button className="admin-btn" onClick={() => go('/')}><ArrowLeft className="h-4 w-4" /> View website</button>
            <button className="admin-btn" onClick={() => void signOut().then(() => go('/'))}><LogOut className="h-4 w-4" /> Sign out</button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-4 pb-2">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setTab(id)}
              className={`flex flex-none items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${tab === id ? 'bg-white text-black' : 'text-white/60 hover:bg-white/10 hover:text-white'}`}>
              <Icon className="h-4 w-4" /> {label}
            </button>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-8">
        {usingStarterData && (
          <div className="mb-6 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-200">
            The database tables are not set up yet{error ? ` (${error})` : ''}. Run <code>supabase/setup.sql</code> in the Supabase SQL editor, then refresh.
          </div>
        )}
        {tab === 'products' && <ProductsAdmin />}
        {tab === 'brands' && <BrandsAdmin />}
        {tab === 'site' && <SiteAdmin />}
        {tab === 'admins' && <AdminsAdmin />}
      </main>
    </div>
  );
}
