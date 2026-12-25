type Props = {
  flipIntervalMin: number;
  onFlipIntervalMinChange: (next: number) => void;
};

export function SettingsExtras({ flipIntervalMin, onFlipIntervalMinChange }: Props) {
  return (
    <>
      <label>
        <span>Change turns every (minutes)</span>
        <input
          type="number"
          min={5}
          max={120}
          step={5}
          value={flipIntervalMin}
          onChange={(e) => onFlipIntervalMinChange(Math.max(5, Number(e.target.value) || 25))}
        />
      </label>

      <p className="settings-help">
        The phone that starts a round decides how long a turn is. The page prefers people who have
        never been together, then the pair that was together longest ago.
      </p>
    </>
  );
}
