import { Link, usePage } from '@inertiajs/react';
import { LogOut, School } from 'lucide-react';
import { schoolNavigation } from '@/navigation/school-navigation';
import type { SchoolNavigationItem } from '@/navigation/school-navigation';

export function SchoolNavigation({ items = schoolNavigation }: { items?: SchoolNavigationItem[] }) {
    const { url } = usePage();

    return (
        <aside className="flex w-[238px] shrink-0 flex-col bg-[#218c24] text-white max-[900px]:w-[68px]">
            <div className="flex h-[60px] items-center gap-2.5 border-b border-white/40 px-4 max-[900px]:justify-center max-[900px]:px-2">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#168324]"><School className="size-6" /></div>
                <div className="min-w-0 max-[900px]:hidden"><div className="truncate text-[16px] font-semibold leading-5">Morning Star</div><div className="text-xs font-medium">Private School</div></div>
            </div>
            <nav className="flex-1 overflow-y-auto py-2">
                {items.map(({ label, icon: Icon, href }) => {
                    const onInventoryRoute = url.startsWith('/inventory/') || url === '/' || url === '/dashboard';
                    const active = label === 'Inventory' ? onInventoryRoute : label === 'Dashboard' && url === '/school/dashboard';
                    const className = `mx-2 flex h-[40px] items-center gap-3 rounded-full px-5 text-[14px] font-medium max-[900px]:mx-1 max-[900px]:justify-center max-[900px]:px-0 ${active ? 'bg-white text-slate-950' : 'text-white hover:bg-white/10'}`;
                    const content = <><Icon className="size-[18px] shrink-0" /><span className="truncate max-[900px]:hidden">{label}</span></>;
                    return href
                        ? <Link key={label} href={href} title={label} className={className}>{content}</Link>
                        : <div key={label} title={label} className={className}>{content}</div>;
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

export default function SchoolLayout({ children, navigationItems }: {
    children: React.ReactNode;
    navigationItems?: SchoolNavigationItem[];
}) {
    return (
        <div className="flex h-screen min-h-[640px] overflow-hidden bg-white p-0.5 font-sans text-slate-950">
            <SchoolNavigation items={navigationItems} />
            <main className="min-w-0 flex-1 overflow-y-auto bg-[#f0f0f0] p-[13px]">
                <div className="mx-auto flex min-h-full max-w-[1600px] flex-col gap-1.5 rounded-xl">{children}</div>
            </main>
        </div>
    );
}
