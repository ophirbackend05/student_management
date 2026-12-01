import { Head } from '@inertiajs/react';
import { useState } from 'react';
import {
    Activity, AlertTriangle, Archive, BookOpen, Bus, CalendarDays,
    CalendarRange, CheckSquare, ChevronDown, ClipboardList, CreditCard,
    Cuboid, GraduationCap, LayoutDashboard, LogOut, Megaphone,
    Package, PackageCheck, School, ShoppingCart, Stethoscope, Truck,
    UserRound, Users, Wallet, Boxes, Clock3, TrendingUp, DollarSign,
    Plus, Search, Pencil, Trash2, X, Tag, Ruler, PackageSearch,
} from 'lucide-react';

const navigation = [
    { label: 'Dashboard', icon: LayoutDashboard },
    { label: 'Teacher', icon: GraduationCap },
    { label: "Teacher’s Diary", icon: ClipboardList },
    { label: 'Student', icon: Users },
    { label: 'Guardians', icon: UserRound },
    { label: 'Attendance', icon: CheckSquare },
    { label: 'Fees & Payment', icon: CreditCard },
    { label: 'Announcement', icon: Megaphone },
    { label: 'Time Table & Calendar', icon: CalendarDays },
    { label: 'Class & Subject', icon: BookOpen },
    { label: 'Exams', icon: ClipboardList },
    { label: 'School News', icon: Archive },
    { label: 'Student Health', icon: Stethoscope },
    { label: 'Student Bank', icon: Wallet },
    { label: 'ID Card', icon: UserRound },
    { label: 'Ferry', icon: Bus },
    { label: 'Inventory', icon: Package },
    { label: 'HR', icon: Users },
];

const lowStock = [
    { code: 'text00007', name: 'textbook', qty: 9 },
    { code: 'text00007', name: 'textbook', qty: 9 },
    { code: 'text00007', name: 'textbook', qty: 9 },
    { code: 'text00007', name: 'textbook', qty: 9 },
];

const transactions = [
    { type: 'PO_RECEIVE', name: 'Uniforms', amount: '140,000' },
    { type: 'ADJUSTMENT', name: 'Uniforms', amount: '165,000' },
    { type: 'SO_SALE', name: 'Textbook', amount: '140,000' },
    { type: 'SO_SALE', name: 'Workbooks', amount: '80,000' },
];

function Metric({ icon: Icon, label, value, detail, color, iconColor }: {
    icon: typeof DollarSign; label: string; value: string; detail?: string; color: string; iconColor: string;
}) {
    const accent = {
        blue: 'border-blue-500',
        violet: 'border-violet-500',
        amber: 'border-amber-500',
    }[color] ?? 'border-slate-300';
    const badge = {
        blue: 'bg-blue-100 text-blue-600',
        violet: 'bg-violet-100 text-violet-600',
        amber: 'bg-amber-100 text-amber-600',
    }[iconColor] ?? 'bg-slate-100 text-slate-600';
    return (
        <div className={`relative flex min-h-[88px] items-center justify-between overflow-hidden rounded-xl border-l-2 ${accent} bg-white px-5 py-4`}>
            <div className={`absolute right-2 top-2 rounded-md p-1.5 ${badge}`}>
                <Icon className="size-3.5" />
            </div>
            <span className="pr-2 text-[11px] font-medium text-slate-700">{label}</span>
            <div className="pt-3 text-right">
                <div className="whitespace-nowrap text-[15px] font-bold text-slate-950">{value}</div>
                {detail && <div className="mt-0.5 text-[10px] text-slate-500">{detail}</div>}
            </div>
        </div>
    );
}

function Sidebar() {
    return (
        <aside className="flex w-[238px] shrink-0 flex-col bg-[#218c24] text-white max-[900px]:w-[68px]">
            <div className="flex h-[60px] items-center gap-2.5 border-b border-white/40 px-4 max-[900px]:justify-center max-[900px]:px-2">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#168324]"><School className="size-6" /></div>
                <div className="min-w-0 max-[900px]:hidden"><div className="truncate text-[16px] font-semibold leading-5">Morning Star</div><div className="text-xs font-medium">Private School</div></div>
            </div>
            <nav className="flex-1 overflow-y-auto py-2">
                {navigation.map(({ label, icon: Icon }) => {
                    const active = label === 'Inventory';
                    return <div key={label} title={label} className={`mx-2 flex h-[40px] items-center gap-3 rounded-full px-5 text-[14px] font-medium max-[900px]:mx-1 max-[900px]:justify-center max-[900px]:px-0 ${active ? 'bg-white text-slate-950' : 'text-white hover:bg-white/10'}`}>
                        <Icon className="size-[18px] shrink-0" /><span className="truncate max-[900px]:hidden">{label}</span>
                    </div>;
                })}
            </nav>
            <div className="border-t border-white/40 p-4 max-[900px]:p-2">
                <div className="flex items-center gap-3 rounded-lg bg-white/95 p-2.5 text-[#178523] max-[900px]:justify-center">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-[#218c24] text-sm font-semibold text-white">DC</div>
                    <div className="min-w-0 flex-1 max-[900px]:hidden"><div className="truncate text-xs font-semibold">Danang Calvin</div><div className="text-[10px] text-slate-500">Admin</div></div>
                    <LogOut className="size-4 max-[900px]:hidden" />
                </div>
            </div>
        </aside>
    );
}

type Category = { id: number; name: string; description: string; created: string };

const starterCategories: Category[] = [
    { id: 1, name: 'Uniforms', description: 'All uniforms', created: '28-11-2026 · 1:55 PM' },
    { id: 2, name: 'Textbooks', description: 'All textbooks & work books', created: '28-11-2026 · 1:55 PM' },
    { id: 3, name: 'Stationary', description: 'All stationary', created: '28-11-2026 · 1:55 PM' },
    { id: 4, name: 'Lab & Special Equipment', description: 'All equipments', created: '28-11-2026 · 1:55 PM' },
];

function CategoryManagement() {
    const [categories, setCategories] = useState(starterCategories);
    const [query, setQuery] = useState('');
    const [modal, setModal] = useState<'add' | 'edit' | null>(null);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');

    const openAdd = () => {
        setEditingId(null);
        setName('');
        setDescription('');
        setModal('add');
    };
    const openEdit = (category: Category) => {
        setEditingId(category.id);
        setName(category.name);
        setDescription(category.description);
        setModal('edit');
    };
    const saveCategory = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!name.trim()) return;
        if (modal === 'edit' && editingId !== null) {
            setCategories((items) => items.map((item) => item.id === editingId ? { ...item, name: name.trim(), description: description.trim() } : item));
        } else {
            setCategories((items) => [...items, { id: Date.now(), name: name.trim(), description: description.trim(), created: '01-12-2026 · 10:30 AM' }]);
        }
        setModal(null);
    };
    const filteredCategories = categories.filter((category) => `${category.name} ${category.description}`.toLowerCase().includes(query.toLowerCase()));

    return (
        <>
            <section className="rounded-xl bg-white px-5 py-3.5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div><h2 className="text-[18px] font-semibold">Categories Management</h2><p className="mt-1 text-[12px] text-[#756c6c]">Organize products into categories for efficient inventory tracking.</p></div>
                    <button onClick={openAdd} className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-[12px] font-semibold shadow-sm hover:bg-slate-50"><Plus className="size-3.5" />Add New Category</button>
                </div>
            </section>
            <section className="min-h-[390px] flex-1 rounded-xl bg-white p-4">
                <label className="flex h-10 max-w-[340px] items-center gap-2 rounded-lg border border-slate-300 px-3 text-slate-400 focus-within:border-[#218c24]">
                    <Search className="size-4" />
                    <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search Category" className="w-full border-0 bg-transparent text-[12px] text-slate-800 outline-none placeholder:text-slate-400 focus:ring-0" />
                </label>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredCategories.map((category) => (
                        <article key={category.id} className="min-h-[154px] rounded-xl border border-slate-200 bg-white p-3.5">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="flex size-9 items-center justify-center rounded-lg bg-sky-50 text-sky-700"><Tag className="size-4" /></span>
                                    <div><h3 className="text-[13px] font-semibold">{category.name}</h3><p className="text-[10px] text-slate-400">Category</p></div>
                                </div>
                                <div className="flex items-center gap-1">
                                    <button aria-label={`Edit ${category.name}`} onClick={() => openEdit(category)} className="rounded p-1.5 text-violet-600 hover:bg-violet-50"><Pencil className="size-3.5" /></button>
                                    <button aria-label={`Delete ${category.name}`} onClick={() => setCategories((items) => items.filter((item) => item.id !== category.id))} className="rounded p-1.5 text-red-500 hover:bg-red-50"><Trash2 className="size-3.5" /></button>
                                </div>
                            </div>
                            <p className="mt-3 min-h-6 text-[11px] text-slate-600">{category.description}</p>
                            <div className="mt-2 border-t border-slate-100 pt-2.5 text-[9px] text-slate-400">Created: {category.created}</div>
                        </article>
                    ))}
                    {filteredCategories.length === 0 && <p className="col-span-full py-12 text-center text-sm text-slate-400">No categories found.</p>}
                </div>
            </section>
            {modal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(null); }}>
                    <form onSubmit={saveCategory} className="w-full max-w-[420px] rounded-xl bg-white p-6 shadow-2xl">
                        <div className="mb-5 flex items-center justify-between"><h2 className="text-[16px] font-semibold">{modal === 'add' ? 'Add New Category' : 'Edit Category'}</h2><button type="button" aria-label="Close" onClick={() => setModal(null)} className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100"><X className="size-4" /></button></div>
                        <div className="space-y-3">
                            <input autoFocus required value={name} onChange={(event) => setName(event.target.value)} placeholder="Category Name*" className="h-10 w-full rounded-md border border-slate-200 px-3 text-[12px] outline-none focus:border-[#218c24] focus:ring-1 focus:ring-[#218c24]" />
                            <textarea value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Description" rows={3} className="w-full resize-none rounded-md border border-slate-200 px-3 py-2.5 text-[12px] outline-none focus:border-[#218c24] focus:ring-1 focus:ring-[#218c24]" />
                        </div>
                        <div className="mt-5 flex justify-end gap-2">
                            <button type="button" onClick={() => setModal(null)} className="h-9 rounded-md border border-slate-200 px-4 text-[12px] font-medium text-slate-600 hover:bg-slate-50">Cancel</button>
                            <button type="submit" className="h-9 rounded-md bg-[#218c24] px-4 text-[12px] font-semibold text-white hover:bg-[#187b1c]">{modal === 'add' ? 'Save Category' : 'Update Category'}</button>
                        </div>
                    </form>
                </div>
            )}
        </>
    );
}

type Unit = { id: number; name: string; symbol: string };

function UnitManagement() {
    const [units, setUnits] = useState<Unit[]>([{ id: 1, name: 'Kilogram', symbol: 'kg' }]);
    const [query, setQuery] = useState('');
    const [modal, setModal] = useState<'add' | 'edit' | null>(null);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [name, setName] = useState('');
    const [symbol, setSymbol] = useState('');

    const openAdd = () => {
        setEditingId(null);
        setName('');
        setSymbol('');
        setModal('add');
    };
    const openEdit = (unit: Unit) => {
        setEditingId(unit.id);
        setName(unit.name);
        setSymbol(unit.symbol);
        setModal('edit');
    };
    const saveUnit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!name.trim() || !symbol.trim()) return;
        if (modal === 'edit' && editingId !== null) {
            setUnits((items) => items.map((unit) => unit.id === editingId ? { ...unit, name: name.trim(), symbol: symbol.trim() } : unit));
        } else {
            setUnits((items) => [...items, { id: Date.now(), name: name.trim(), symbol: symbol.trim() }]);
        }
        setModal(null);
    };
    const visibleUnits = units.filter((unit) => `${unit.name} ${unit.symbol}`.toLowerCase().includes(query.toLowerCase()));

    return (
        <>
            <section className="rounded-xl bg-white px-5 py-3.5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div><h2 className="text-[18px] font-semibold">Unit of Measure (UOM)</h2><p className="mt-1 text-[12px] text-[#756c6c]">Manage measurement units for products, purchasing, and sales inventory.</p></div>
                    <button onClick={openAdd} className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-[12px] font-semibold shadow-sm hover:bg-slate-50"><Plus className="size-3.5" />Add New Unit</button>
                </div>
            </section>
            <section className="min-h-[390px] flex-1 rounded-xl bg-white p-4">
                <label className="flex h-10 max-w-[340px] items-center gap-2 rounded-lg border border-slate-300 px-3 text-slate-400 focus-within:border-[#218c24]">
                    <Search className="size-4" />
                    <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search units or symbols" className="w-full border-0 bg-transparent text-[12px] text-slate-800 outline-none placeholder:text-slate-400 focus:ring-0" />
                </label>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {visibleUnits.map((unit) => <article key={unit.id} className="min-h-[118px] rounded-xl border border-slate-200 p-3.5">
                        <div className="flex items-start justify-between">
                            <div className="flex items-center gap-2"><span className="flex size-9 items-center justify-center rounded-lg bg-sky-50 text-slate-700"><Ruler className="size-4" /></span><div><h3 className="text-[13px] font-semibold">{unit.name}</h3><p className="text-[10px] text-slate-400">Unit of Measure</p></div></div>
                            <div className="flex items-center gap-1"><button aria-label={`Edit ${unit.name}`} onClick={() => openEdit(unit)} className="rounded p-1.5 text-violet-600 hover:bg-violet-50"><Pencil className="size-3.5" /></button><button aria-label={`Delete ${unit.name}`} onClick={() => setUnits((items) => items.filter((item) => item.id !== unit.id))} className="rounded p-1.5 text-red-500 hover:bg-red-50"><Trash2 className="size-3.5" /></button></div>
                        </div>
                        <div className="mt-3 inline-flex rounded-md border border-slate-300 px-2 py-1 text-[10px] font-semibold">Symbol: {unit.symbol}</div>
                    </article>)}
                    {visibleUnits.length === 0 && <p className="col-span-full py-12 text-center text-sm text-slate-400">No units found.</p>}
                </div>
            </section>
            {modal && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(null); }}>
                <form onSubmit={saveUnit} className="w-full max-w-[420px] rounded-xl bg-white p-6 shadow-2xl">
                    <div className="mb-5 flex items-center justify-between"><h2 className="text-[16px] font-semibold">{modal === 'add' ? 'Add New Unit of Measure' : 'Edit Unit of Measure'}</h2><button type="button" aria-label="Close" onClick={() => setModal(null)} className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100"><X className="size-4" /></button></div>
                    <div className="space-y-3"><input autoFocus required value={name} onChange={(event) => setName(event.target.value)} placeholder="Unit Name*" className="h-10 w-full rounded-md border border-slate-200 px-3 text-[12px] outline-none focus:border-[#218c24] focus:ring-1 focus:ring-[#218c24]" /><input required value={symbol} onChange={(event) => setSymbol(event.target.value)} placeholder="Symbol*" className="h-10 w-full rounded-md border border-slate-200 px-3 text-[12px] outline-none focus:border-[#218c24] focus:ring-1 focus:ring-[#218c24]" /></div>
                    <div className="mt-5 flex justify-end gap-2"><button type="button" onClick={() => setModal(null)} className="h-9 rounded-md border border-slate-200 px-4 text-[12px] font-medium text-slate-600 hover:bg-slate-50">Cancel</button><button type="submit" className="h-9 rounded-md bg-[#218c24] px-4 text-[12px] font-semibold text-white hover:bg-[#187b1c]">{modal === 'add' ? 'Save Unit' : 'Update Unit'}</button></div>
                </form>
            </div>}
        </>
    );
}

function CatalogList({ title, description, items }: { title: string; description: string; items: { name: string; detail: string; note: string }[] }) {
    return (
        <>
            <section className="rounded-xl bg-white px-5 py-3.5">
                <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-[18px] font-semibold">{title}</h2><p className="mt-1 text-[12px] text-[#756c6c]">{description}</p></div><button className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-[12px] font-semibold shadow-sm hover:bg-slate-50"><Plus className="size-3.5" />Add New {title.replace(/s$/, '')}</button></div>
            </section>
            <section className="min-h-[390px] flex-1 rounded-xl bg-white p-4"><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{items.map((item) => <article key={item.name} className="rounded-xl border border-slate-200 p-4"><div className="flex items-center gap-2"><span className="flex size-9 items-center justify-center rounded-lg bg-sky-50 text-sky-700"><PackageSearch className="size-4" /></span><div><h3 className="text-[13px] font-semibold">{item.name}</h3><p className="text-[10px] text-slate-400">{item.detail}</p></div></div><p className="mt-3 text-[11px] text-slate-600">{item.note}</p></article>)}</div></section>
        </>
    );
}

function Dashboard() {
    const [activeView, setActiveView] = useState<'dashboard' | 'categories' | 'units' | 'products'>('dashboard');
    const [catalogMenuOpen, setCatalogMenuOpen] = useState(false);
    return (
        <>
            <Head title={activeView === 'dashboard' ? 'Inventory Dashboard' : activeView === 'categories' ? 'Categories Management' : activeView === 'units' ? 'Units of Measure' : 'Products'} />
            <div className="flex h-screen min-h-[640px] overflow-hidden bg-white p-0.5 font-sans text-slate-950">
                <Sidebar />
                <main className="min-w-0 flex-1 overflow-y-auto bg-[#f0f0f0] p-[13px]">
                    <div className="mx-auto flex min-h-full max-w-[1600px] flex-col gap-1.5 rounded-xl">
                        <header className="flex min-h-[84px] items-center gap-4 rounded-xl bg-white px-4 py-3">
                            <div className="flex size-[58px] shrink-0 items-center justify-center rounded-xl bg-[#218c24] text-white"><PackageCheck className="size-7" /></div>
                            <div><h1 className="text-[18px] font-semibold">Inventory</h1><p className="mt-1 text-[12px] text-[#756c6c]">Keep stock and part records accurate.</p></div>
                        </header>
                        <div className="flex min-h-[55px] flex-wrap items-center gap-2 rounded-xl bg-white px-3 py-2 text-[12px] font-medium">
                            <button onClick={() => { setActiveView('dashboard'); setCatalogMenuOpen(false); }} className={`flex h-9 min-w-[140px] items-center justify-center gap-2 rounded-lg px-4 ${activeView === 'dashboard' ? 'bg-[#e3f2e5] text-[#218c24]' : 'hover:bg-slate-50'}`}><LayoutDashboard className="size-3.5" />Dashboard</button>
                            <div className="relative">
                                <button aria-expanded={catalogMenuOpen} onClick={() => setCatalogMenuOpen((open) => !open)} className={`flex items-center gap-2 rounded-lg px-4 py-2 ${activeView !== 'dashboard' ? 'bg-[#e3f2e5] text-[#218c24]' : 'hover:bg-slate-50'}`}><Cuboid className="size-3.5" />Catalog &amp; Inventory<ChevronDown className={`size-3.5 text-slate-500 transition-transform ${catalogMenuOpen ? 'rotate-180' : ''}`} /></button>
                                {catalogMenuOpen && <div className="absolute left-2 top-full z-40 mt-2 w-[174px] rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg">
                                    <button onClick={() => { setActiveView('categories'); setCatalogMenuOpen(false); }} className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-[11px] hover:bg-slate-100"><Tag className="size-3" />Categories</button>
                                    <button onClick={() => { setActiveView('units'); setCatalogMenuOpen(false); }} className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-[11px] hover:bg-slate-100"><Ruler className="size-3" />Units of Measure</button>
                                    <button onClick={() => { setActiveView('products'); setCatalogMenuOpen(false); }} className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-[11px] hover:bg-slate-100"><PackageSearch className="size-3" />Products</button>
                                </div>}
                            </div>
                            <button className="flex items-center gap-2 px-4 py-2"><Truck className="size-3.5" />Suppliers</button>
                            <button className="flex items-center gap-2 px-4 py-2"><ShoppingCart className="size-3.5" />Purchasing</button>
                            <button className="flex items-center gap-2 px-4 py-2"><Activity className="size-3.5" />Stock Adjustments</button>
                            <button className="flex items-center gap-2 px-4 py-2"><ClipboardList className="size-3.5" />Reports<ChevronDown className="ml-12 size-3.5 text-slate-500" /></button>
                        </div>
                        {activeView === 'categories' ? <CategoryManagement /> : activeView === 'units' ? <UnitManagement /> : activeView === 'products' ? <CatalogList title="Products" description="Browse and organize school inventory products." items={[{ name: 'Textbook', detail: 'text00007 · Textbooks', note: 'Stock: 9 pcs · Min limit: 10 pcs' }, { name: 'Uniforms', detail: 'uniform001 · Uniforms', note: 'Uniform items for students' }, { name: 'Workbooks', detail: 'workbook003 · Textbooks', note: 'Stocked learning materials' }]} /> : <><section className="rounded-xl bg-white px-5 pb-3 pt-3.5">
                            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-2">
                                <div><h2 className="text-[18px] font-semibold">Store Overview</h2><p className="mt-1 text-[12px] text-[#756c6c]">Real-time analytics for sales, revenue, inventory stocks, and operations.</p></div>
                                <div className="flex h-9 items-center gap-2 rounded-lg bg-[#eef7ef] px-3 text-[12px] font-medium"><CalendarRange className="size-4 text-[#218c24]" />30 / 11 / 2026<CalendarDays className="ml-1 size-4 text-slate-700" /></div>
                            </div>
                            <div className="mt-2 grid gap-3 rounded-xl bg-[#f0f0f0] p-2 sm:grid-cols-2 xl:grid-cols-4">
                                <Metric icon={DollarSign} label="TODAY’S SALE" value="1,395,560 MMK" color="blue" iconColor="blue" />
                                <Metric icon={TrendingUp} label="MONTHLY REVENUE" value="4,823,760 MMK" detail="Generated this month" color="violet" iconColor="violet" />
                                <Metric icon={Boxes} label="INVENTORY VALUE" value="127,186,300 MMK" detail="Across 29 items" color="amber" iconColor="amber" />
                                <div className="relative flex min-h-[88px] items-center justify-between rounded-xl border-l-2 border-red-500 bg-white px-5 py-4"><div className="absolute right-2 top-2 rounded-md bg-red-50 p-1.5"><AlertTriangle className="size-3.5 text-red-500" /></div><span className="text-[11px] font-medium">LOW STOCK ALERTS</span><strong className="pt-3 text-[17px] text-red-500">5 Items</strong></div>
                            </div>
                        </section>
                        <div className="grid gap-4 pb-4 lg:grid-cols-2">
                            <section className="rounded-xl bg-white p-4">
                                <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-2"><span className="flex size-9 items-center justify-center rounded-md bg-red-50 text-red-500"><AlertTriangle className="size-5" /></span><h2 className="text-[16px] font-semibold">Low Stock Items (5)</h2></div><button className="flex h-10 items-center gap-4 rounded-lg border border-slate-200 px-5 text-sm">All Category<ChevronDown className="size-4" /></button></div>
                                <div className="space-y-3 px-2">{lowStock.map((item, index) => <div key={`${item.code}-${index}`} className="flex min-h-[69px] items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#f8f9fa] px-5 py-3"><div><div className="text-[12px] font-semibold"><span className="mr-2 text-[#218c24]">#</span>{item.code}</div><div className="ml-3 mt-1 text-[14px] font-semibold">{item.name}</div></div><div className="shrink-0"><div className="flex items-center gap-1 rounded-lg border border-red-500 px-2 py-1 text-[12px] font-medium text-red-600"><Cuboid className="size-3.5" />Stock {item.qty} pcs</div><div className="mt-0.5 text-[10px] text-slate-400">Min Limit 10pcs</div></div></div>)}</div>
                            </section>
                            <section className="rounded-xl bg-white p-4">
                                <div className="mb-4 flex items-center gap-2"><span className="flex size-9 items-center justify-center rounded-md bg-sky-50 text-sky-600"><Clock3 className="size-5" /></span><h2 className="text-[16px] font-semibold">Recent Transactions (SO &amp; PO)</h2></div>
                                <div className="space-y-3 px-2">{transactions.map((item, index) => <div key={`${item.type}-${index}`} className="flex min-h-[69px] items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#f8f9fa] px-8 py-2"><div><span className="rounded-full border border-slate-200 px-2 py-1 text-[11px] text-slate-500">{item.type}</span><div className="ml-1 mt-1.5 text-[14px] font-semibold">{item.name}</div></div><div className="text-right"><div className="text-[14px] font-semibold text-[#218c24]">{item.amount} &nbsp;MMK</div><div className="text-[10px] text-slate-400">2026-11-30</div></div></div>)}</div>
                            </section>
                        </div></>}
                    </div>
                </main>
            </div>
        </>
    );
}

Dashboard.layout = (page: React.ReactNode) => page;

export default Dashboard;
