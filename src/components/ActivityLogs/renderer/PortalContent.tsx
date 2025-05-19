import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';

// types
import { PortalContentProps } from '@/components/ActivityLogs/types';

// styles
import * as Styles from '@/components/ActivityLogs/renderer/Renderer.module.scss';

const PortalContent: React.FC<PortalContentProps> = ({ children, triggerRef, isOpen }) => {
  const [position, setPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    const updatePosition = () => {
      if (isOpen && triggerRef.current) {
        const rect = triggerRef.current.getBoundingClientRect();
        setPosition({
          top: rect.bottom + 4,
          left: rect.left - 150,
        });
      }
    };

    updatePosition();

    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);

    return () => {
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [isOpen, triggerRef]);

  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div
      style={{
        position: 'fixed',
        top: position.top,
        left: position.left,
      }}
      className={Styles['portal-menu-container']}
      onClick={(e) => e.stopPropagation()}
    >
      {children}
    </div>,
    document.body,
  );
};

export default PortalContent;
