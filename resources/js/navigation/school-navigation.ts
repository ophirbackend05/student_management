import {
    Archive, BookOpen, Bus, CalendarDays, CheckSquare, ClipboardList,
    CreditCard, GraduationCap, LayoutDashboard, Megaphone, Package,
    Stethoscope, UserRound, Users, Wallet,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type SchoolNavigationItem = {
    label: string;
    icon: LucideIcon;
    href?: string;
};

export const schoolNavigation: SchoolNavigationItem[] = [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/inventory/dashboard' },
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
    { label: 'Inventory', icon: Package, href: '/inventory/dashboard' },
    { label: 'HR', icon: Users },
];
