import { Component as KineticNavigation } from '@/components/ui/sterling-gate-kinetic-navigation';

interface NavbarProps {
  selectedCount: number;
  onOpenRitual: () => void;
}

export function Navbar({ selectedCount, onOpenRitual }: NavbarProps) {
  return (
    <KineticNavigation
      selectedCount={selectedCount}
      onOpenRitual={onOpenRitual}
    />
  );
}
