import Link from "next/link";
import { useRouter } from "next/router";
import { Home } from "lucide-react";

const BottomNavItem = ({ href, icon, label }) => {
  const router = useRouter();
  const isActive = router.pathname === href;

  return (
    <Link href={href}>
      <div
        className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors
        ${ isActive ? "text-primary" : "text-muted-foreground hover:text-primary"}`}>
        {icon}
        <span className="text-xs mt-1">{label}</span>
      </div>
    </Link>
  );
};

export default function BottomNav({ t }) {
  const navItems = [{ href: "/", label: t.home, icon: <Home size={22} /> }];

  if (navItems.length === 0) return null;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-background border-t border-border shadow-2xl z-40">
      <div className="flex justify-around items-center h-full">
        {navItems.map((item) => (
          <BottomNavItem key={item.href} {...item} />
        ))}
      </div>
    </div>
  );
}
