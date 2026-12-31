import {
  LayoutDashboard,
  Users,
  School,
  Building2,
  Armchair,
  CalendarDays,
  CalendarClock,
  ClipboardList,
  Grid3x3,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  matchPrefixes: string[];
  icon: typeof LayoutDashboard;
  group: "main" | "exam";
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    href: "/",
    matchPrefixes: ["/"],
    icon: LayoutDashboard,
    group: "main",
  },
  {
    label: "Students",
    href: "/students",
    matchPrefixes: ["/students"],
    icon: Users,
    group: "main",
  },
  {
    label: "Classes",
    href: "/classes",
    matchPrefixes: ["/classes"],
    icon: School,
    group: "main",
  },
  {
    label: "Rooms",
    href: "/rooms",
    matchPrefixes: ["/rooms"],
    icon: Building2,
    group: "main",
  },
  {
    label: "Benches",
    href: "/benches",
    matchPrefixes: ["/benches"],
    icon: Armchair,
    group: "main",
  },
  {
    label: "Exams",
    href: "/exams",
    matchPrefixes: ["/exams"],
    icon: CalendarDays,
    group: "exam",
  },
  {
    label: "Timetable",
    href: "/timetable",
    matchPrefixes: ["/timetable"],
    icon: CalendarClock,
    group: "exam",
  },
  {
    label: "Registrations",
    href: "/registrations",
    matchPrefixes: ["/registrations"],
    icon: ClipboardList,
    group: "exam",
  },
  {
    label: "Seat Allocation",
    href: "/allocations",
    matchPrefixes: ["/allocations"],
    icon: Grid3x3,
    group: "exam",
  },
];
