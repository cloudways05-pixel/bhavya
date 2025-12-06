type Profile = {
  id: string;
  displayName: string;
  age: number;
  religion?: string;
  community?: string;
  caste?: string;
  location?: string;
  height?: string;
  profession?: string;
  income?: string;
  education?: string;
  maritalStatus?: string;
};

type Props = {
  profile: Profile;
  onInterest?: (profileId: string) => void;
  onSuperInterest?: (profileId: string) => void;
  onShortlist?: (profileId: string) => void;
  onChat?: (profileId: string) => void;
  pending?: boolean;
  skeleton?: boolean;
};

import { BriefcaseIcon, MoneyIcon, EducationIcon, RingIcon, HeartIcon, SparkleIcon, StarIcon, ChatIcon } from "./icons";

export default function DashboardFeedItem({ profile, onInterest, onSuperInterest, onShortlist, onChat, pending, skeleton }: Props) {
  const avatar = `https://i.pravatar.cc/160?u=${profile.id}`;
  if (skeleton) {
    return (
      <article className="feed-card">
        <div className="feed-left">
          <div className="photo-placeholder">
            <div className="skeleton photo" />
          </div>
        </div>
        <div className="feed-main">
          <div className="skeleton title" style={{ width: "40%" }} />
          <div className="skeleton title" style={{ width: "60%", marginTop: 8 }} />
          <div className="skeleton bar" style={{ width: "35%", marginTop: 8 }} />
          <div className="feed-actions" style={{ marginTop: 12 }}>
            <div className="skeleton bar" style={{ width: 80 }} />
            <div className="skeleton bar" style={{ width: 120 }} />
            <div className="skeleton bar" style={{ width: 100 }} />
            <div className="skeleton bar" style={{ width: 70 }} />
          </div>
        </div>
      </article>
    );
  }
  return (
    <article className="feed-card">
      <div className="feed-left">
        <div className="photo-placeholder">
          <img src={avatar} alt={profile.displayName} className="photo" />
          <button className="btn light small req-photo">Request photo</button>
        </div>
      </div>
      <div className="feed-main">
        <div className="feed-top">
          <div className="active">Active Yesterday</div>
          <h3 className="feed-name">{profile.displayName}, {profile.age}</h3>
          <div className="feed-submeta">{profile.height || "4ft 0in"} • {profile.location || "—"} • {profile.caste || profile.religion || "—"}</div>
          <ul className="feed-meta-list">
            <li className="feed-meta-item"><BriefcaseIcon className="icon" />{profile.profession || "Looking for job"}</li>
            <li className="feed-meta-item"><MoneyIcon className="icon" />{profile.income || "No Income"}</li>
          </ul>
          <ul className="feed-meta-list">
            <li className="feed-meta-item"><EducationIcon className="icon" />{profile.education || "B.A"}</li>
            <li className="feed-meta-item"><RingIcon className="icon" />{profile.maritalStatus || "Never Married"}</li>
          </ul>
        </div>
      </div>
      <div className="feed-actions">
        <button className="btn" disabled={!!pending} onClick={() => onInterest?.(profile.id)}><HeartIcon className="action-icon" />Interest</button>
        <button className="btn" disabled={!!pending} onClick={() => onSuperInterest?.(profile.id)}><SparkleIcon className="action-icon" />Super Interest</button>
        <button className="btn" disabled={!!pending} onClick={() => onShortlist?.(profile.id)}><StarIcon className="action-icon" />Shortlist</button>
        <button className="btn" disabled={!!pending} onClick={() => onChat?.(profile.id)}><ChatIcon className="action-icon" />Chat</button>
      </div>
    </article>
  );
}
