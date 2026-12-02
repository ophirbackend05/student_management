import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { Pencil, Plus, Search, Tag, Trash2, X } from 'lucide-react';

type Category = { id: number; name: string; description: string; created: string };
const initialCategories: Category[] = [
    { id: 1, name: 'Uniforms', description: 'All uniforms', created: '28-11-2026 · 1:55 PM' },
    { id: 2, name: 'Textbooks', description: 'All textbooks & work books', created: '28-11-2026 · 1:55 PM' },
    { id: 3, name: 'Stationary', description: 'All stationary', created: '28-11-2026 · 1:55 PM' },
    { id: 4, name: 'Lab & Special Equipment', description: 'All equipments', created: '28-11-2026 · 1:55 PM' },
];

export default function Categories() {
    const [categories, setCategories] = useState(initialCategories);
    const [query, setQuery] = useState('');
    const [modal, setModal] = useState<'add' | 'edit' | null>(null);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const openAdd = () => { setEditingId(null); setName(''); setDescription(''); setModal('add'); };
    const openEdit = (item: Category) => { setEditingId(item.id); setName(item.name); setDescription(item.description); setModal('edit'); };
    const save = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!name.trim()) return;
        if (modal === 'edit' && editingId !== null) setCategories((items) => items.map((item) => item.id === editingId ? { ...item, name: name.trim(), description: description.trim() } : item));
        else setCategories((items) => [...items, { id: Date.now(), name: name.trim(), description: description.trim(), created: '01-12-2026 · 10:30 AM' }]);
        setModal(null);
    };
    const visible = categories.filter((item) => `${item.name} ${item.description}`.toLowerCase().includes(query.toLowerCase()));

    return <>
        <Head title="Categories Management" />
        <section className="rounded-xl bg-white px-5 py-3.5"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-[18px] font-semibold">Categories Management</h2><p className="mt-1 text-[12px] text-[#756c6c]">Organize products into categories for efficient inventory tracking.</p></div><button onClick={openAdd} className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-[12px] font-semibold shadow-sm hover:bg-slate-50"><Plus className="size-3.5" />Add New Category</button></div></section>
        <section className="min-h-[390px] flex-1 rounded-xl bg-white p-4"><label className="flex h-10 max-w-[340px] items-center gap-2 rounded-lg border border-slate-300 px-3 text-slate-400 focus-within:border-[#218c24]"><Search className="size-4" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search Category" className="w-full border-0 bg-transparent text-[12px] text-slate-800 outline-none placeholder:text-slate-400 focus:ring-0" /></label>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{visible.map((item) => <article key={item.id} className="min-h-[154px] rounded-xl border border-slate-200 p-3.5"><div className="flex items-start justify-between"><div className="flex items-center gap-2"><span className="flex size-9 items-center justify-center rounded-lg bg-sky-50 text-sky-700"><Tag className="size-4" /></span><div><h3 className="text-[13px] font-semibold">{item.name}</h3><p className="text-[10px] text-slate-400">Category</p></div></div><div className="flex gap-1"><button aria-label={`Edit ${item.name}`} onClick={() => openEdit(item)} className="rounded p-1.5 text-violet-600 hover:bg-violet-50"><Pencil className="size-3.5" /></button><button aria-label={`Delete ${item.name}`} onClick={() => setCategories((items) => items.filter((entry) => entry.id !== item.id))} className="rounded p-1.5 text-red-500 hover:bg-red-50"><Trash2 className="size-3.5" /></button></div></div><p className="mt-3 min-h-6 text-[11px] text-slate-600">{item.description}</p><div className="mt-2 border-t border-slate-100 pt-2.5 text-[9px] text-slate-400">Created: {item.created}</div></article>)}{visible.length === 0 && <p className="col-span-full py-12 text-center text-sm text-slate-400">No categories found.</p>}</div>
        </section>
        {modal && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(null); }}><form onSubmit={save} className="w-full max-w-[420px] rounded-xl bg-white p-6 shadow-2xl"><div className="mb-5 flex items-center justify-between"><h2 className="text-[16px] font-semibold">{modal === 'add' ? 'Add New Category' : 'Edit Category'}</h2><button type="button" aria-label="Close" onClick={() => setModal(null)} className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100"><X className="size-4" /></button></div><div className="space-y-3"><input autoFocus required value={name} onChange={(event) => setName(event.target.value)} placeholder="Category Name*" className="h-10 w-full rounded-md border border-slate-200 px-3 text-[12px] outline-none focus:border-[#218c24] focus:ring-1 focus:ring-[#218c24]" /><textarea value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Description" rows={3} className="w-full resize-none rounded-md border border-slate-200 px-3 py-2.5 text-[12px] outline-none focus:border-[#218c24] focus:ring-1 focus:ring-[#218c24]" /></div><div className="mt-5 flex justify-end gap-2"><button type="button" onClick={() => setModal(null)} className="h-9 rounded-md border border-slate-200 px-4 text-[12px] text-slate-600 hover:bg-slate-50">Cancel</button><button type="submit" className="h-9 rounded-md bg-[#218c24] px-4 text-[12px] font-semibold text-white">{modal === 'add' ? 'Save Category' : 'Update Category'}</button></div></form></div>}
    </>;
}
