export interface ShareDetailsCardProps {
  title: string;
  subtitle?: string;
  label: string;
  onChange: (value: string) => void;
  onShare: () => void;
}
