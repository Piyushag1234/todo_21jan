/* eslint-disable no-var */
/* eslint-disable no-unused-vars */
/* eslint-disable vars-on-top */
/* eslint-disable @typescript-eslint/no-namespace */

declare module 'remote/*';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      ElemBefore: React.ReactNode;
    }
  }
}
declare module 'remote/*';
declare module 'enterprise-shell-remote/*';
declare module 'enterprise-shell-remote/*';
declare module 'ingestion-ui-remote/*';
declare module 'clear-recon-ui-remote/*';
declare module 'clear-data-viewer-remote/*';
declare module 'react-dom';
declare module 'max-itc-remote/*';
declare module 'react-beautiful-dnd';
declare module 'ct-recon-framework-remote/*';
declare module 'clear-ingestion-remote/*';

declare module '*.svg' {
  import React = require('react');

  export const ReactComponent: React.SFC<React.SVGProps<SVGSVGElement>>;
  const src: string;
  export default src;
}

declare module '*.jpg' {
  const content: string;
  export default content;
}

declare module '*.png' {
  const content: string;
  export default content;
}

declare module '*.json' {
  const content: string;
  export default content;
}

declare module '*.scss' {
  const content: { [className: string]: string };
  export = content;
}
declare module '*.css' {
  const content: Record<string, string>;
  export default content;
}
