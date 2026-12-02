import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import {
    Activity, CalendarDays, CalendarRange, ChevronDown, ClipboardList,
    Cuboid, LayoutDashboard, Package, PackageSearch, Ruler, ShoppingCart,
    Tag, Truck,
} from 'lucide-react';
import SchoolLayout from '@/layouts/school-layout';

export default function InventoryLayout({ children }: { children: React.ReactNode }) {
    const { url } = usePage();
    const [catalogOpen, setCatalogOpen] = useState(false);
    const activeView = url.includes('/categories') ? 'categories' : url.includes('/units-of-measure') ? 'units' : url.includes('/products') ? 'products' : 'dashboard';

    return (
        <SchoolLayout>
            <header className="flex min-h-[84px] items-center gap-4 rounded-xl bg-white px-4 py-3">
                <div className="flex size-[58px] shrink-0 items-center justify-center rounded-xl bg-[#218c24] text-white"><Package className="size-7" /></div>
                <div><h1 className="text-[18px] font-semibold">Inventory</h1><p className="mt-1 text-[12px] text-[#756c6c]">Keep stock and part records accurate.</p></div>
            </header>
            <nav className="flex min-h-[55px] flex-wrap items-center gap-2 rounded-xl bg-white px-3 py-2 text-[12px] font-medium">
                <Link href="/inventory/dashboard" className={`flex h-9 min-w-[140px] items-center justify-center gap-2 rounded-lg px-4 ${activeView === 'dashboard' ? 'bg-[#e3f2e5] text-[#218c24]' : 'hover:bg-slate-50'}`}><LayoutDashboard className="size-3.5" />Dashboard</Link>
                <div className="relative">
                    <button aria-expanded={catalogOpen} onClick={() => setCatalogOpen((open) => !open)} className={`flex items-center gap-2 rounded-lg px-4 py-2 ${activeView !== 'dashboard' ? 'bg-[#e3f2e5] text-[#218c24]' : 'hover:bg-slate-50'}`}><Cuboid className="size-3.5" />Catalog &amp; Inventory<ChevronDown className={`size-3.5 text-slate-500 transition-transform ${catalogOpen ? 'rotate-180' : ''}`} /></button>
                    {catalogOpen && <div className="absolute left-2 top-full z-40 mt-2 w-[174px] rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg">
                        <Link href="/inventory/categories" onClick={() => setCatalogOpen(false)} className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-[11px] hover:bg-slate-100"><Tag className="size-3" />Categories</Link>
                        <Link href="/inventory/units-of-measure" onClick={() => setCatalogOpen(false)} className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-[11px] hover:bg-slate-100"><Ruler className="size-3" />Units of Measure</Link>
                        <Link href="/inventory/products" onClick={() => setCatalogOpen(false)} className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-[11px] hover:bg-slate-100"><PackageSearch className="size-3" />Products</Link>
                    </div>}
                </div>
                <button className="flex items-center gap-2 px-4 py-2"><Truck className="size-3.5" />Suppliers</button>
                <button className="flex items-center gap-2 px-4 py-2"><ShoppingCart className="size-3.5" />Purchasing</button>
                <button className="flex items-center gap-2 px-4 py-2"><Activity className="size-3.5" />Stock Adjustments</button>
                <button className="flex items-center gap-2 px-4 py-2"><ClipboardList className="size-3.5" />Reports<ChevronDown className="ml-12 size-3.5 text-slate-500" /></button>
            </nav>
            {children}
        </SchoolLayout>
    );
}
