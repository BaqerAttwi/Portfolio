import { tracks } from '../data/profile';

export default function TrackFilter({ value, onChange, label }) {
  return <div className="filters" role="group" aria-label={label}>
    {tracks.map(track => <button type="button" key={track.id} onClick={() => onChange(track.id)}
      aria-pressed={track.id === value}>{track.title}</button>)}
  </div>;
}