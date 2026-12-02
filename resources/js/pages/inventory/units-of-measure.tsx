import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { Pencil, Plus, Ruler, Search, Trash2, X } from 'lucide-react';

type Unit = { id: number; name: string; symbol: string };

export default function UnitsOfMeasure() {
    const [units, setUnits] = useState<Unit[]>([{ id: 1, name: 'Kilogram', symbol: 'kg' }]);
    const [query, setQuery] = useState('');
    const [modal, setModal] = useState<'add' | 'edit' | null>(null);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [name, setName] = useState('');
    const [symbol, setSymbol] = useState('');
    const openAdd = () => { setEditingId(null); setName(''); setSymbol(''); setModal('add'); };
    const openEdit = (unit: Unit) => { setEditingId(unit.id); setName(unit.name); setSymbol(unit.symbol); setModal('edit'); };
    const save = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!name.trim() || !symbol.trim()) return;
        if (modal === 'edit' && editingId !== null) setUnits((items) => items.map((unit) => unit.id === editingId ? { ...unit, name: name.trim(), symbol: symbol.trim() } : unit));
        else setUnits((items) => [...items, { id: Date.now(), name: name.trim(), symbol: symbol.trim() }]);
        setModal(null);
    };
    const visible = units.filter((unit) => `${unit.name} ${unit.symbol}`.toLowerCase().includes(query.toLowerCase()));

    return <>
        <Head title="Units of Measure" />
        <section className="rounded-xl bg-white px-5 py-3.5"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-[18px] font-semibold">Unit of Measure (UOM)</h2><p className="mt-1 text-[12px] text-[#756c6c]">Manage measurement units for products, purchasing, and sales inventory.</p></div><button onClick={openAdd} className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-[12px] font-semibold shadow-sm hover:bg-slate-50"><Plus className="size-3.5" />Add New Unit</button></div></section>
        <section className="min-h-[390px] flex-1 rounded-xl bg-white p-4"><label className="flex h-10 max-w-[340px] items-center gap-2 rounded-lg border border-slate-300 px-3 text-slate-400 focus-within:border-[#218c24]"><Search className="size-4" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search units or symbols" className="w-full border-0 bg-transparent text-[12px] text-slate-800 outline-none placeholder:text-slate-400 focus:ring-0" /></label>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{visible.map((unit) => <article key={unit.id} className="min-h-[118px] rounded-xl border border-slate-200 p-3.5"><div className="flex items-start justify-between"><div className="flex items-center gap-2"><span className="flex size-9 items-center justify-center rounded-lg bg-sky-50 text-slate-700"><Ruler className="size-4" /></span><div><h3 className="text-[13px] font-semibold">{unit.name}</h3><p className="text-[10px] text-slate-400">Unit of Measure</p></div></div><div className="flex gap-1"><button aria-label={`Edit ${unit.name}`} onClick={() => openEdit(unit)} className="rounded p-1.5 text-violet-600 hover:bg-violet-50"><Pencil className="size-3.5" /></button><button aria-label={`Delete ${unit.name}`} onClick={() => setUnits((items) => items.filter((item) => item.id !== unit.id))} className="rounded p-1.5 text-red-500 hover:bg-red-50"><Trash2 className="size-3.5" /></button></div></div><div className="mt-3 inline-flex rounded-md border border-slate-300 px-2 py-1 text-[10px] font-semibold">Symbol: {unit.symbol}</div></article>)}{visible.length === 0 && <p className="col-span-full py-12 text-center text-sm text-slate-400">No units found.</p>}</div>
        </section>
        {modal && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(null); }}><form onSubmit={save} className="w-full max-w-[420px] rounded-xl bg-white p-6 shadow-2xl"><div className="mb-5 flex items-center justify-between"><h2 className="text-[16px] font-semibold">{modal === 'add' ? 'Add New Unit of Measure' : 'Edit Unit of Measure'}</h2><button type="button" aria-label="Close" onClick={() => setModal(null)} className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100"><X className="size-4" /></button></div><div className="space-y-3"><input autoFocus required value={name} onChange={(event) => setName(event.target.value)} placeholder="Unit Name*" className="h-10 w-full rounded-md border border-slate-200 px-3 text-[12px] outline-none focus:border-[#218c24] focus:ring-1 focus:ring-[#218c24]" /><input required value={symbol} onChange={(event) => setSymbol(event.target.value)} placeholder="Symbol*" className="h-10 w-full rounded-md border border-slate-200 px-3 text-[12px] outline-none focus:border-[#218c24] focus:ring-1 focus:ring-[#218c24]" /></div><div className="mt-5 flex justify-end gap-2"><button type="button" onClick={() => setModal(null)} className="h-9 rounded-md border border-slate-200 px-4 text-[12px] text-slate-600 hover:bg-slate-50">Cancel</button><button type="submit" className="h-9 rounded-md bg-[#218c24] px-4 text-[12px] font-semibold text-white">{modal === 'add' ? 'Save Unit' : 'Update Unit'}</button></div></form></div>}
    </>;
}
