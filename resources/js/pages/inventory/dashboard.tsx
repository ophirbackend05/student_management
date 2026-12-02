import { Head } from '@inertiajs/react';
import { Activity, AlertTriangle, Boxes, CalendarDays, CalendarRange, Clock3, Cuboid, DollarSign, TrendingUp } from 'lucide-react';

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

function Metric({ icon: Icon, label, value, detail, color, badge }: { icon: typeof DollarSign; label: string; value: string; detail?: string; color: string; badge: string }) {
    return <div className={`relative flex min-h-[88px] items-center justify-between overflow-hidden rounded-xl border-l-2 ${color} bg-white px-5 py-4`}><div className={`absolute right-2 top-2 rounded-md p-1.5 ${badge}`}><Icon className="size-3.5" /></div><span className="pr-2 text-[11px] font-medium text-slate-700">{label}</span><div className="pt-3 text-right"><div className="whitespace-nowrap text-[15px] font-bold text-slate-950">{value}</div>{detail && <div className="mt-0.5 text-[10px] text-slate-500">{detail}</div>}</div></div>;
}

export default function InventoryDashboard() {
    return <>
        <Head title="Inventory Dashboard" />
        <section className="rounded-xl bg-white px-5 pb-3 pt-3.5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-2"><div><h2 className="text-[18px] font-semibold">Store Overview</h2><p className="mt-1 text-[12px] text-[#756c6c]">Real-time analytics for sales, revenue, inventory stocks, and operations.</p></div><div className="flex h-9 items-center gap-2 rounded-lg bg-[#eef7ef] px-3 text-[12px] font-medium"><CalendarRange className="size-4 text-[#218c24]" />30 / 11 / 2026<CalendarDays className="ml-1 size-4 text-slate-700" /></div></div>
            <div className="mt-2 grid gap-3 rounded-xl bg-[#f0f0f0] p-2 sm:grid-cols-2 xl:grid-cols-4">
                <Metric icon={DollarSign} label="TODAY’S SALE" value="1,395,560 MMK" color="border-blue-500" badge="bg-blue-100 text-blue-600" />
                <Metric icon={TrendingUp} label="MONTHLY REVENUE" value="4,823,760 MMK" detail="Generated this month" color="border-violet-500" badge="bg-violet-100 text-violet-600" />
                <Metric icon={Boxes} label="INVENTORY VALUE" value="127,186,300 MMK" detail="Across 29 items" color="border-amber-500" badge="bg-amber-100 text-amber-600" />
                <div className="relative flex min-h-[88px] items-center justify-between rounded-xl border-l-2 border-red-500 bg-white px-5 py-4"><div className="absolute right-2 top-2 rounded-md bg-red-50 p-1.5"><AlertTriangle className="size-3.5 text-red-500" /></div><span className="text-[11px] font-medium">LOW STOCK ALERTS</span><strong className="pt-3 text-[17px] text-red-500">5 Items</strong></div>
            </div>
        </section>
        <div className="grid gap-4 pb-4 lg:grid-cols-2">
            <section className="rounded-xl bg-white p-4"><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-2"><span className="flex size-9 items-center justify-center rounded-md bg-red-50 text-red-500"><AlertTriangle className="size-5" /></span><h2 className="text-[16px] font-semibold">Low Stock Items (5)</h2></div><button className="flex h-10 items-center gap-4 rounded-lg border border-slate-200 px-5 text-sm">All Category</button></div><div className="space-y-3 px-2">{lowStock.map((item, index) => <div key={`${item.code}-${index}`} className="flex min-h-[69px] items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#f8f9fa] px-5 py-3"><div><div className="text-[12px] font-semibold"><span className="mr-2 text-[#218c24]">#</span>{item.code}</div><div className="ml-3 mt-1 text-[14px] font-semibold">{item.name}</div></div><div className="shrink-0"><div className="flex items-center gap-1 rounded-lg border border-red-500 px-2 py-1 text-[12px] font-medium text-red-600"><Cuboid className="size-3.5" />Stock {item.qty} pcs</div><div className="mt-0.5 text-[10px] text-slate-400">Min Limit 10pcs</div></div></div>)}</div></section>
            <section className="rounded-xl bg-white p-4"><div className="mb-4 flex items-center gap-2"><span className="flex size-9 items-center justify-center rounded-md bg-sky-50 text-sky-600"><Clock3 className="size-5" /></span><h2 className="text-[16px] font-semibold">Recent Transactions (SO &amp; PO)</h2></div><div className="space-y-3 px-2">{transactions.map((item, index) => <div key={`${item.type}-${index}`} className="flex min-h-[69px] items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#f8f9fa] px-8 py-2"><div><span className="rounded-full border border-slate-200 px-2 py-1 text-[11px] text-slate-500">{item.type}</span><div className="ml-1 mt-1.5 text-[14px] font-semibold">{item.name}</div></div><div className="text-right"><div className="text-[14px] font-semibold text-[#218c24]">{item.amount} &nbsp;MMK</div><div className="text-[10px] text-slate-400">2026-11-30</div></div></div>)}</div></section>
        </div>
    </>;
}
