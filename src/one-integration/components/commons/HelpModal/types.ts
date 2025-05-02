export interface HelpModalProps {
  helpUrl: string;
  title: React.ReactNode;
  isOpen: boolean;
  onClose: () => void;
  onMetricsTrack?: (eventName: string) => void;
}
