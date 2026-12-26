export default function Background() {
  return (
    <div aria-hidden>
      <div className="aurora" />
      {Array.from({ length: 44 }, (_, i) => (
        <i key={i} className="dot" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 61) % 100}%`, width: 1 + (i % 3), height: 1 + (i % 3), animationDelay: `${(i % 9) * 0.5}s` }} />
      ))}
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} className="float" style={{ left: `${5 + i * 10}%`, fontSize: 10 + (i % 4) * 4, animationDelay: `${(i * 3.7) % 15}s` }}>♥</span>
      ))}
    </div>
  );
}
