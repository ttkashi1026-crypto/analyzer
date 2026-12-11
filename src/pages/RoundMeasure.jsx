import { useEffect, useState } from "react";

const getDateKey = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;
};

function RoundMeasure({
  roundRecords,
  setRoundRecords,
  setPage,
  editingIndex = null,
  activeRoundId = null,
  draft = null,
  onDraftChange,
  onFinishRound,
  onFinishEditing,
}) {
  const editingRecord =
    editingIndex === null ? null : roundRecords[editingIndex];
  const activeDraft = editingRecord ? null : draft;
  const initialValue = (key, fallback = 0) =>
    Number(editingRecord?.[key] ?? activeDraft?.[key] ?? fallback);

  const [hole, setHole] = useState(() => initialValue("hole", 1));
  const [currentHoleRecorded, setCurrentHoleRecorded] = useState(
    () => activeDraft?.holeRecorded ?? false,
  );
  const [par, setPar] = useState(() => initialValue("par", 4));

  const [dwShot, setDwShot] = useState(() => initialValue("dwShot"));
  const [dwMiss, setDwMiss] = useState(() => initialValue("dwMiss"));
  const [dwPenalty, setDwPenalty] = useState(() => initialValue("dwPenalty"));

  const [fwShot, setFwShot] = useState(() => initialValue("fwShot"));
  const [fwMiss, setFwMiss] = useState(() => initialValue("fwMiss"));
  const [fwPenalty, setFwPenalty] = useState(() => initialValue("fwPenalty"));

  const [utShot, setUtShot] = useState(() => initialValue("utShot"));
  const [utMiss, setUtMiss] = useState(() => initialValue("utMiss"));
  const [utPenalty, setUtPenalty] = useState(() => initialValue("utPenalty"));

  const [ironShot, setIronShot] = useState(() => initialValue("ironShot"));
  const [ironMiss, setIronMiss] = useState(() => initialValue("ironMiss"));
  const [ironPenalty, setIronPenalty] = useState(() => initialValue("ironPenalty"));

  const [approachShot, setApproachShot] = useState(() => initialValue("approachShot"));
  const [approachMiss, setApproachMiss] = useState(() => initialValue("approachMiss"));
  const [approachPenalty, setApproachPenalty] = useState(() => initialValue("approachPenalty"));

  const [putt, setPutt] = useState(() => initialValue("putt"));

  const score =
    dwShot +
    fwShot +
    utShot +
    ironShot +
    approachShot +
    putt +
    dwPenalty +
    fwPenalty +
    utPenalty +
    ironPenalty +
    approachPenalty;

  useEffect(() => {
    if (!activeRoundId || editingRecord) return;
    onDraftChange?.({
      roundId: activeRoundId,
      completed: activeDraft?.completed ?? false,
      recordedOn: activeDraft?.recordedOn || getDateKey(),
      holeRecorded: currentHoleRecorded,
      hole,
      par,
      dwShot,
      dwMiss,
      dwPenalty,
      fwShot,
      fwMiss,
      fwPenalty,
      utShot,
      utMiss,
      utPenalty,
      ironShot,
      ironMiss,
      ironPenalty,
      approachShot,
      approachMiss,
      approachPenalty,
      putt,
      updatedAt: Date.now(),
    });
  }, [
    activeRoundId,
    editingRecord,
    activeDraft?.recordedOn,
    activeDraft?.completed,
    currentHoleRecorded,
    hole,
    par,
    dwShot,
    dwMiss,
    dwPenalty,
    fwShot,
    fwMiss,
    fwPenalty,
    utShot,
    utMiss,
    utPenalty,
    ironShot,
    ironMiss,
    ironPenalty,
    approachShot,
    approachMiss,
    approachPenalty,
    putt,
    onDraftChange,
  ]);

  const Counter = ({ label, value, setValue }) => (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "6px 0",
      }}
    >
      <span
        style={{
          fontSize: "18px",
          fontWeight: "bold",
        }}
      >
        {label}
      </span>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <button
          onClick={() =>
            setValue(Math.max(0, value - 1))
          }
          style={{
            width: "48px",
            height: "48px",
            fontSize: "26px",
            fontWeight: "bold",
          }}
        >
          −
        </button>

        <div
          style={{
            width: "56px",
            textAlign: "center",
            fontSize: "28px",
            fontWeight: "bold",
          }}
        >
          {value}
        </div>

        <button
          onClick={() => setValue(value + 1)}
          style={{
            width: "48px",
            height: "48px",
            fontSize: "26px",
            fontWeight: "bold",
          }}
        >
          ＋
        </button>
      </div>
    </div>
  );

  const saveCurrentHole = (completeRound = false) => {
    const record = {
      recordedOn: editingRecord?.recordedOn || activeDraft?.recordedOn || getDateKey(),
      ...(editingRecord?.roundId || activeRoundId
        ? { roundId: editingRecord?.roundId || activeRoundId }
        : {}),
      hole, par, score, dwShot, dwMiss, dwPenalty, fwShot, fwMiss, fwPenalty,
      utShot, utMiss, utPenalty, ironShot, ironMiss, ironPenalty,
      approachShot, approachMiss, approachPenalty, putt,
    };

    if (editingRecord) {
      setRoundRecords(roundRecords.map((current, index) => index === editingIndex ? record : current));
      onFinishEditing?.();
      setPage("round-result");
      return;
    }

    if (completeRound) {
      if (!currentHoleRecorded) {
        setRoundRecords((current) => [...current, record]);
      }
      onFinishRound?.(activeRoundId);
      setPage("round-result");
      return;
    }

    if (currentHoleRecorded) return;
    setRoundRecords((current) => [...current, record]);
    if (hole >= 18) {
      setCurrentHoleRecorded(true);
      return;
    }

    setHole(hole + 1);
    setCurrentHoleRecorded(false);
    setPar(4);
    setDwShot(0); setDwMiss(0); setDwPenalty(0);
    setFwShot(0); setFwMiss(0); setFwPenalty(0);
    setUtShot(0); setUtMiss(0); setUtPenalty(0);
    setIronShot(0); setIronMiss(0); setIronPenalty(0);
    setApproachShot(0); setApproachMiss(0); setApproachPenalty(0);
    setPutt(0);
  };

  return (
    <div className="container roundMeasure">
      <div className="screenTitle">
        {editingRecord ? "2-1. ラウンド記録修正" : "2-1. ラウンド記録"}
      </div>

      <h1 className="title">
        {editingRecord ? `✏️ ${hole}Hの記録修正` : "🏌️ ラウンド記録"}
      </h1>

      <div className="card">
        <Counter
          label="Hole"
          value={hole}
          setValue={(v) => {
            setHole(Math.min(18, Math.max(1, v)));
            setCurrentHoleRecorded(false);
          }}
        />

        <Counter
          label="PAR"
          value={par}
          setValue={(v) =>
            setPar(Math.min(5, Math.max(3, v)))
          }
        />
      </div>

      <div className="card">
        <h3>🏌️ DR</h3>

        <Counter
          label="打数"
          value={dwShot}
          setValue={setDwShot}
        />

        <Counter
          label="ミス"
          value={dwMiss}
          setValue={setDwMiss}
        />

        <Counter
          label="ペナルティ"
          value={dwPenalty}
          setValue={setDwPenalty}
        />
      </div>

      <div className="card">
        <h3>🏌️ FW</h3>

        <Counter
          label="打数"
          value={fwShot}
          setValue={setFwShot}
        />

        <Counter
          label="ミス"
          value={fwMiss}
          setValue={setFwMiss}
        />

        <Counter
          label="ペナルティ"
          value={fwPenalty}
          setValue={setFwPenalty}
        />
      </div>
      <div className="card">
        <h3>🏌️ UT</h3>

        <Counter label="打数" value={utShot} setValue={setUtShot} />
        <Counter label="ミス" value={utMiss} setValue={setUtMiss} />
        <Counter
          label="ペナルティ"
          value={utPenalty}
          setValue={setUtPenalty}
        />
      </div>
            <div className="card">
        <h3>🏌️ アイアン</h3>

        <Counter
          label="打数"
          value={ironShot}
          setValue={setIronShot}
        />

        <Counter
          label="ミス"
          value={ironMiss}
          setValue={setIronMiss}
        />

        <Counter
          label="ペナルティ"
          value={ironPenalty}
          setValue={setIronPenalty}
        />
      </div>

      <div className="card">
        <h3>🏌️ アプローチ</h3>

        <Counter
          label="打数"
          value={approachShot}
          setValue={setApproachShot}
        />

        <Counter
          label="ミス"
          value={approachMiss}
          setValue={setApproachMiss}
        />

        <Counter
          label="ペナルティ"
          value={approachPenalty}
          setValue={setApproachPenalty}
        />
      </div>

      <div className="card">
        <h3>⛳ パット</h3>

        <Counter
          label="打数"
          value={putt}
          setValue={setPutt}
        />
      </div>

      <div
        className="card"
        style={{
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: "22px",
            color: "#666",
          }}
        >
          現在スコア
        </div>

        <div
          style={{
            fontSize: "46px",
            fontWeight: "bold",
            color: "#2e7d32",
            marginTop: "8px",
          }}
        >
          {score}
        </div>
      </div>

      <button
        className="menuButton"
        disabled={currentHoleRecorded}
        onClick={() => saveCurrentHole(false)}
      >
        {editingRecord ? "変更を保存" : currentHoleRecorded ? "18H記録済み" : "記録する"}
      </button>

      {!editingRecord && (
        <button className="roundFinishButton" onClick={() => saveCurrentHole(true)}>
          ラウンド終了
        </button>
      )}

      <button
        className="backButton"
        onClick={() => {
          if (editingRecord) {
            onFinishEditing?.();
            setPage("round-result");
            return;
          }
          setPage("round-menu");
        }}
      >
        {editingRecord ? "キャンセル" : "戻る"}
      </button>
    </div>
  );
}

export default RoundMeasure;
