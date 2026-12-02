import { Head } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { ImagePlus, Pencil, Plus, Search, Trash2, Upload, X } from 'lucide-react';

type MarginType = 'Percentage %' | 'Fixed Amount';
type Product = {
    id: number;
    category: string;
    name: string;
    image: string;
    sku: string;
    barcode: string;
    uom: string;
    stock: number;
    minimumStock: number;
    purchasePrice: number;
    marginType: MarginType;
    marginValue: number;
};

const categories = ['Office & Filing Supplies', 'Art & Craft Supplies', 'Desk & School Accessories', 'Stationery'];
const units = ['pcs', 'box', 'pack', 'set'];
const initialProducts: Product[] = [
    { id: 1, category: categories[0], name: 'HB Wooden Pencil', image: '✏️', sku: 'PRD-00006', barcode: '', uom: 'pcs', stock: 11, minimumStock: 10, purchasePrice: 300, marginType: 'Percentage %', marginValue: 16.67 },
    { id: 2, category: categories[0], name: 'Sticky Notes Pad', image: '🗒️', sku: 'PRD-00007', barcode: '', uom: 'pcs', stock: 11, minimumStock: 10, purchasePrice: 9000, marginType: 'Percentage %', marginValue: 30 },
    { id: 3, category: categories[1], name: 'Color Pencil Set', image: '🖍️', sku: 'PRD-00008', barcode: '', uom: 'pcs', stock: 11, minimumStock: 10, purchasePrice: 300, marginType: 'Percentage %', marginValue: 16.67 },
    { id: 4, category: categories[2], name: 'Plastic Ruler', image: '📐', sku: 'PRD-00009', barcode: '', uom: 'pcs', stock: 11, minimumStock: 10, purchasePrice: 300, marginType: 'Percentage %', marginValue: 16.67 },
    { id: 5, category: categories[0], name: 'Plastic Ring Binder Files', image: '📕', sku: 'PRD-00010', barcode: '', uom: 'pcs', stock: 11, minimumStock: 10, purchasePrice: 300, marginType: 'Percentage %', marginValue: 16.67 },
    { id: 6, category: categories[0], name: '2B Wooden Pencil', image: '✏️', sku: 'PRD-00011', barcode: '', uom: 'pcs', stock: 11, minimumStock: 10, purchasePrice: 300, marginType: 'Percentage %', marginValue: 16.67 },
];

const blankProduct = (): Omit<Product, 'id'> => ({
    category: categories[0], name: '', image: '', sku: '', barcode: '', uom: 'pcs',
    stock: 0, minimumStock: 10, purchasePrice: 0, marginType: 'Percentage %', marginValue: 0,
});

function salePrice(product: Pick<Product, 'purchasePrice' | 'marginType' | 'marginValue'>) {
    const amount = product.marginType === 'Percentage %'
        ? product.purchasePrice * (1 + product.marginValue / 100)
        : product.purchasePrice + product.marginValue;
    return Math.round(amount);
}

function ProductModal({
    mode, initial, onClose, onSave,
}: {
    mode: 'add' | 'edit';
    initial: Product | Omit<Product, 'id'>;
    onClose: () => void;
    onSave: (product: Omit<Product, 'id'>) => void;
}) {
    const [form, setForm] = useState<Omit<Product, 'id'>>({
        category: initial.category,
        name: initial.name,
        image: initial.image,
        sku: initial.sku,
        barcode: initial.barcode,
        uom: initial.uom,
        stock: initial.stock,
        minimumStock: initial.minimumStock,
        purchasePrice: initial.purchasePrice,
        marginType: initial.marginType,
        marginValue: initial.marginValue,
    });
    const [imagePreview, setImagePreview] = useState(initial.image);
    const setField = <K extends keyof Omit<Product, 'id'>>(key: K, value: Omit<Product, 'id'>[K]) => {
        setForm((current) => ({ ...current, [key]: value }));
    };
    const handleImage = (file?: File) => {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            const result = String(reader.result ?? '');
            setImagePreview(result);
            setField('image', result);
        };
        reader.readAsDataURL(file);
    };
    const fieldClass = 'h-8 min-w-0 w-full rounded-md border border-slate-200 bg-white px-2.5 text-[11px] outline-none focus:border-[#218c24] focus:ring-1 focus:ring-[#218c24]';
    const labelClass = 'mb-1 block text-[9px] font-medium text-slate-500';

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/45 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
            <form onSubmit={(event) => { event.preventDefault(); onSave(form); }} style={{ width: 'min(520px, calc(100vw - 32px))', maxHeight: '90vh' }} className="overflow-y-auto rounded-xl bg-white p-5 shadow-2xl">
                <div className="mb-3 flex items-center justify-between"><h2 className="text-[15px] font-semibold">{mode === 'add' ? 'Add New Product' : 'Edit Product'}</h2><button type="button" aria-label="Close" onClick={onClose} className="rounded-md p-1 text-slate-400 hover:bg-slate-100"><X className="size-4" /></button></div>

                <section>
                    <label className={labelClass}>PRODUCT IMAGE</label>
                    <label className="flex h-[90px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-400 bg-[#eef7ef] text-center text-[9px] font-medium hover:bg-[#e7f2e8]">
                        {imagePreview.startsWith('data:') ? <img src={imagePreview} alt="Product preview" className="h-full max-h-[84px] max-w-[200px] object-contain" /> : imagePreview ? <span className="text-3xl">{imagePreview}</span> : <><Upload className="size-4" /><span>Click to upload image</span></>}
                        <input type="file" accept="image/*" className="sr-only" onChange={(event) => handleImage(event.target.files?.[0])} />
                    </label>
                </section>

                <section className="mt-3 border-t border-slate-100 pt-2.5">
                    <h3 className="mb-2 text-[9px] font-bold">BASIC INFORMATION</h3>
                    <div className="grid gap-2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))' }}>
                        <input required aria-label="Product Name" value={form.name} onChange={(event) => setField('name', event.target.value)} placeholder="Product Name" className={fieldClass} />
                        <select aria-label="Category" value={form.category} onChange={(event) => setField('category', event.target.value)} className={fieldClass}>{categories.map((category) => <option key={category}>{category}</option>)}</select>
                    </div>
                </section>

                <section className="mt-3 border-t border-slate-100 pt-2.5">
                    <h3 className="mb-2 text-[9px] font-bold">IDENTIFIERS, UNITS &amp; STOCK</h3>
                    <div className="grid gap-2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))' }}>
                        <input aria-label="Custom SKU" value={form.sku} onChange={(event) => setField('sku', event.target.value)} placeholder="Custom SKU" className={fieldClass} />
                        <input aria-label="Barcode" value={form.barcode} onChange={(event) => setField('barcode', event.target.value)} placeholder="Barcode" className={fieldClass} />
                        <select aria-label="Base UOM" value={form.uom} onChange={(event) => setField('uom', event.target.value)} className={fieldClass}>{units.map((unit) => <option key={unit}>{unit}</option>)}</select>
                        <div><label className={labelClass}>Minimum Stock (Min Stock)</label><input aria-label="Minimum Stock" type="number" min="0" value={form.minimumStock} onChange={(event) => setField('minimumStock', Number(event.target.value))} className={fieldClass} /></div>
                    </div>
                </section>

                <section className="mt-3 border-t border-slate-100 pt-2.5">
                    <h3 className="mb-2 text-[9px] font-bold">PRICING &amp; MARGINS</h3>
                    <div className="grid gap-2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 135px), 1fr))' }}>
                        <div><label className={labelClass}>Purchase Price</label><div className="relative"><input aria-label="Purchase Price" type="number" min="0" value={form.purchasePrice} onChange={(event) => setField('purchasePrice', Number(event.target.value))} className={`${fieldClass} pr-12`} /><span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-400">MMK</span></div></div>
                        <div><label className={labelClass}>Margin Type</label><select aria-label="Margin Type" value={form.marginType} onChange={(event) => setField('marginType', event.target.value as MarginType)} className={fieldClass}><option>Percentage %</option><option>Fixed Amount</option></select></div>
                        <div><label className={labelClass}>{form.marginType === 'Percentage %' ? 'Margin Percentage' : 'Margin Amount'}</label><div className="relative"><input aria-label="Margin Value" type="number" min="0" step="0.01" value={form.marginValue} onChange={(event) => setField('marginValue', Number(event.target.value))} className={`${fieldClass} pr-12`} /><span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-400">{form.marginType === 'Percentage %' ? '%' : 'MMK'}</span></div></div>
                    </div>
                    <div className="mt-3 h-1.5 rounded-full bg-[#e9f5e9]" />
                </section>

                <div className="mt-3 flex justify-end gap-2 border-t border-slate-100 pt-3"><button type="button" onClick={onClose} className="h-8 rounded-md border border-slate-200 px-3.5 text-[11px] font-medium text-slate-600 hover:bg-slate-50">Cancel</button><button type="submit" className="h-8 rounded-md bg-[#218c24] px-3.5 text-[11px] font-semibold text-white hover:bg-[#187b1c]">{mode === 'add' ? 'Save Product' : 'Save Update'}</button></div>
            </form>
        </div>
    );
}

export default function Products() {
    const [products, setProducts] = useState(initialProducts);
    const [query, setQuery] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All Category');
    const [modal, setModal] = useState<'add' | 'edit' | null>(null);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [draft, setDraft] = useState<Omit<Product, 'id'>>(blankProduct());
    const filteredProducts = useMemo(() => products.filter((product) => {
        const matchesQuery = `${product.name} ${product.sku} ${product.category} ${product.barcode}`.toLowerCase().includes(query.toLowerCase());
        const matchesCategory = categoryFilter === 'All Category' || product.category === categoryFilter;
        return matchesQuery && matchesCategory;
    }), [products, query, categoryFilter]);
    const openAdd = () => { setEditingId(null); setDraft(blankProduct()); setModal('add'); };
    const openEdit = (product: Product) => {
        const { id: _id, ...details } = product;
        setEditingId(product.id);
        setDraft(details);
        setModal('edit');
    };
    const saveProduct = (product: Omit<Product, 'id'>) => {
        if (modal === 'edit' && editingId !== null) setProducts((items) => items.map((item) => item.id === editingId ? { ...product, id: editingId } : item));
        else setProducts((items) => [...items, { ...product, id: Date.now(), sku: product.sku || `PRD-${String(items.length + 1).padStart(5, '0')}` }]);
        setModal(null);
    };
    const money = (amount: number) => `${amount.toLocaleString()} MMK`;

    return <>
        <Head title="Products Inventory" />
        <section className="rounded-xl bg-white px-5 py-3.5"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-[18px] font-semibold">Products Inventory</h2><p className="mt-1 text-[12px] text-[#756c6c]">Manage specific product variants, SKUs, pricing, and stock levels with pagination.</p></div><button onClick={openAdd} className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-[12px] font-semibold shadow-sm hover:bg-slate-50"><Plus className="size-3.5" />Add New Product</button></div></section>
        <section className="min-h-0 flex-1 rounded-xl bg-white p-4">
            <div className="mb-3 flex flex-wrap items-center gap-2"><select aria-label="Filter by category" value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)} className="h-9 rounded-lg border border-slate-300 bg-white px-3 text-[12px]"><option>All Category</option>{categories.map((category) => <option key={category}>{category}</option>)}</select><label className="flex h-9 w-full max-w-[340px] items-center gap-2 rounded-lg border border-slate-300 px-3 text-slate-400 focus-within:border-[#218c24]"><Search className="size-3.5" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search units or symbols" className="w-full border-0 bg-transparent text-[11px] text-slate-800 outline-none placeholder:text-slate-400 focus:ring-0" /></label></div>
            <div className="overflow-x-auto rounded-sm border border-slate-200"><table className="w-full min-w-[980px] border-collapse text-left text-[10px]"><thead className="bg-[#f1faf1] text-[#218c24]"><tr>{['Category', 'Product Name', 'Image', 'UOM', 'Bar Code', 'Stock In Hand', 'Cost Price', 'Sales Price', 'Action'].map((heading) => <th key={heading} className="border-b border-r border-slate-200 px-2 py-2 text-center font-semibold last:border-r-0">{heading}</th>)}</tr></thead><tbody>{filteredProducts.map((product) => <tr key={product.id} className="border-b border-slate-200 last:border-b-0 hover:bg-slate-50/70"><td className="max-w-[145px] border-r border-slate-200 px-2 py-2.5 align-top text-[9px]">{product.category}</td><td className="min-w-[140px] border-r border-slate-200 px-2 py-2"><div className="font-semibold text-slate-800">{product.name}</div><div className="mt-0.5 text-[8px] text-slate-500">SKU: {product.sku || '—'}</div></td><td className="border-r border-slate-200 px-2 py-1.5 text-center">{product.image.startsWith('data:') ? <img src={product.image} alt={product.name} className="mx-auto size-9 rounded-md object-cover" /> : <span className="mx-auto flex size-9 items-center justify-center rounded-md bg-slate-100 text-xl">{product.image || <ImagePlus className="size-4 text-slate-400" />}</span>}</td><td className="border-r border-slate-200 px-2 py-2 text-center"><span>{product.uom}</span><span className="ml-1 rounded border border-green-300 px-1 text-[7px] text-green-700">Base</span></td><td className="border-r border-slate-200 px-2 py-2 text-slate-500">{product.barcode || '-'}</td><td className="border-r border-slate-200 px-2 py-2 text-right"><strong>{product.stock}</strong><div className="text-[8px] text-slate-400">Min {product.minimumStock}</div></td><td className="border-r border-slate-200 px-2 py-2 text-right font-semibold">{money(product.purchasePrice)}</td><td className="border-r border-slate-200 px-2 py-2 text-right font-semibold">{money(salePrice(product))}</td><td className="px-2 py-2 text-center"><div className="flex justify-center gap-1"><button aria-label={`Edit ${product.name}`} onClick={() => openEdit(product)} className="rounded p-1 text-violet-600 hover:bg-violet-50"><Pencil className="size-3" /></button><button aria-label={`Delete ${product.name}`} onClick={() => setProducts((items) => items.filter((item) => item.id !== product.id))} className="rounded p-1 text-red-500 hover:bg-red-50"><Trash2 className="size-3" /></button></div></td></tr>)}</tbody></table>{filteredProducts.length === 0 && <p className="p-10 text-center text-sm text-slate-400">No products found.</p>}</div>
            <div className="mt-3 flex items-center justify-between text-[10px] text-slate-500"><span>Showing {filteredProducts.length} of {products.length} products</span><div className="flex items-center gap-2"><button disabled className="rounded border border-slate-200 px-2 py-1 disabled:opacity-40">Previous</button><span className="rounded bg-[#218c24] px-2.5 py-1 text-white">1</span><button disabled className="rounded border border-slate-200 px-2 py-1 disabled:opacity-40">Next</button></div></div>
        </section>
        {modal && <ProductModal mode={modal} initial={modal === 'edit' ? products.find((item) => item.id === editingId) ?? draft : draft} onClose={() => setModal(null)} onSave={saveProduct} />}
    </>;
}
