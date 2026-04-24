import { useCurrentFrame, interpolate, spring } from "remotion";

export const MyComp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = { fps: 30 };

  const scale = spring({ fps, frame, config: { damping: 200 } });
  const opacity = interpolate(frame, [0, 30], [0, 1]);

  return (
    <div
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          opacity,
          textAlign: "center",
        }}
      >
        <h1 style={{ color: "white", fontSize: "120px", margin: 0 }}>
          Hello World
        </h1>
        <p style={{ color: "white", fontSize: "48px" }}>
          Frame {frame}
        </p>
      </div>
    </div>
  );
};