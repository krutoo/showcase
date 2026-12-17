import type { CSSProperties } from 'react';

export const meta = {
  category: 'Playground',
  title: 'Button example',
};

const styles = {
  button: {
    padding: '0 16px',
    height: '40px',
    color: '#fff',
    background: '#1289a7',
    borderRadius: '8px',
    fontWeight: '600',
    cursor: 'pointer',
  } satisfies CSSProperties,
};

export default function ButtonStory() {
  const handleClick = () => {
    alert('Button clicked!');
  };

  return (
    <button style={styles.button} onClick={handleClick}>
      Some action
    </button>
  );
}
