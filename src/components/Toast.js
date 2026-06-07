export default function Toast({ msg, type = 'success' }) {
  const bg = type === 'error' ? '#A32D2D' : type === 'warn' ? '#854F0B' : '#0a1628';
  return (
    <div style={{
      position: 'fixed', bottom: '2rem', right: '2rem',
      background: bg, color: 'white',
      padding: '14px 22px', borderRadius: 12,
      fontSize: 14, zIndex: 9999,
      boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
      animation: 'fadeUp 0.4s ease',
      display: 'flex', alignItems: 'center', gap: 10,
      maxWidth: 340,
    }}>
      {msg}
    </div>
  );
}
