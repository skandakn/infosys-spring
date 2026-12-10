import React from 'react';

export function BrandMark({ variant = 'nav' }) {
  if (variant === 'email') {
    return (
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
        <span
          style={{
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: '-0.4px',
            color: '#0b76c8',
            lineHeight: 1,
          }}
        >
          Infosys <span style={{ color: '#e15d2f' }}>Springboard</span>
        </span>
      </div>
    );
  }

  if (variant === 'cert') {
    return (
      <span
        style={{
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: '-0.4px',
          color: '#007cc3',
          lineHeight: 1,
        }}
      >
        Infosys Springboard
      </span>
    );
  }

  if (variant === 'splash') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 0.96 }}>
        <span
          style={{
            fontSize: 18,
            fontWeight: 500,
            letterSpacing: '-0.4px',
            color: '#ffffff',
          }}
        >
          Infosys Springboard
        </span>
        <span
          style={{
            fontSize: 10.5,
            fontWeight: 400,
            letterSpacing: '0.4px',
            color: '#b7c2df',
            marginTop: 2,
          }}
        >
          Learning Hub
        </span>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 0.95 }}>
      <span
        style={{
            fontSize: 13.5,
            fontWeight: 500,
            letterSpacing: '-0.3px',
            color: '#ffffff',
          }}
        >
          Infosys Springboard
      </span>
      <span
        style={{
          fontSize: 8.5,
          fontWeight: 400,
          letterSpacing: '0.35px',
          color: '#b4bedb',
          marginTop: 1,
        }}
      >
        Learning
      </span>
    </div>
  );
}
