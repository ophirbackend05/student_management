import { Head } from '@inertiajs/react';
import { PackageSearch, Plus } from 'lucide-react';

const products = [
    { name: 'Textbook', code: 'text00007', category: 'Textbooks', stock: '9 pcs' },
    { name: 'Uniforms', code: 'uniform001', category: 'Uniforms', stock: '42 pcs' },
    { name: 'Workbooks', code: 'workbook003', category: 'Textbooks', stock: '18 pcs' },
];

export default function Products() {
    return <>
        <Head title="Products" />
        <section className="rounded-xl bg-white px-5 py-3.5"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-[18px] font-semibold">Products</h2><p className="mt-1 text-[12px] text-[#756c6c]">Manage products and their inventory details.</p></div><button className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-[12px] font-semibold shadow-sm"><Plus className="size-3.5" />Add New Product</button></div></section>
        <section className="min-h-[390px] flex-1 rounded-xl bg-white p-4"><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{products.map((product) => <article key={product.code} className="rounded-xl border border-slate-200 p-4"><div className="flex items-center gap-2"><span className="flex size-9 items-center justify-center rounded-lg bg-sky-50 text-sky-700"><PackageSearch className="size-4" /></span><div><h3 className="text-[13px] font-semibold">{product.name}</h3><p className="text-[10px] text-slate-400">#{product.code}</p></div></div><div className="mt-4 flex justify-between border-t border-slate-100 pt-3 text-[11px]"><span className="text-slate-500">{product.category}</span><span className="font-semibold text-[#218c24]">{product.stock}</span></div></article>)}</div></section>
    </>;
}
