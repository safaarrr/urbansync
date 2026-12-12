const dots = [[6,6,16,0],[14,9,21,3],[23,5,18,7],[32,8,24,1],[41,6,17,9],[50,10,26,4],[58,5,19,11],[67,8,22,2],[76,6,15,6],[84,9,25,10],[91,5,20,5],[97,7,18,8]];

export default function Aurora() {
  return (
    <div className="aurora" aria-hidden="true">
      <i className="o o1" /><i className="o o2" /><i className="o o3" />
      {dots.map(([x, s, t, d], i) => (
        <i key={i} className="d" style={{ "--x": `${x}%`, "--s": `${s}px`, "--t": `${t}s`, "--d": `${d}s` } as React.CSSProperties} />
      ))}
    </div>
  );
}