import { renderToString } from 'react-dom/server';
import { MotionConfig } from 'framer-motion';
import App from './App';

export function render(url: string): string {
  return renderToString(
    <MotionConfig reducedMotion="always">
      <App initialPath={url} />
    </MotionConfig>
  );
}
