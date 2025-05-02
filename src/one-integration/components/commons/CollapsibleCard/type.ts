export interface CollapsibleCardProps {
  defaultOpen?: boolean;
  isCollapsible?: boolean;
  headerConfig: {
    title: React.ReactNode;
    subtitle?: string;
    iconStart?: React.ReactNode;
    iconEnd?: React.ReactNode;
  };
  dashedBorder?: boolean;
  children?: React.ReactNode;
}
