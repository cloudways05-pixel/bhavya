type Props = {
  id: string;
  displayName: string;
  age: number;
  location?: string;
  religion?: string;
  onShortlist: () => void;
  onInterest: () => void;
};

export default function ProfileCard({ id, displayName, age, location, religion, onShortlist, onInterest }: Props) {
  const avatar = `https://i.pravatar.cc/160?u=${id}`;
  return (
    <article className="card">
      <div style={{ display: "flex", gap: 12 }}>
        <img src={avatar} alt={displayName} width={64} height={64} style={{ borderRadius: 12, objectFit: "cover" }} />
        <div>
          <h3 style={{ margin: 0 }}>{displayName}</h3>
          <div className="meta">{age} • {location} • {religion}</div>
        </div>
      </div>
      <div className="row" style={{ marginTop: 12 }}>
        <button className="btn ghost" onClick={onShortlist}>Shortlist</button>
        <button className="btn" onClick={onInterest}>Send Interest</button>
      </div>
    </article>
  );
}
