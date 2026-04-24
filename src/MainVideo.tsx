import {
  AbsoluteFill,
  Sequence,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
  Img,
  Audio,
  staticFile,
} from "remotion";

const FPS = 30;

const segments = [
  { start: 0, end: 178, text: "Hoje vou te mostrar a receita de um pão que tem apenas três ingredientes." },
  { start: 178, end: 434, text: "E o melhor de tudo, não leva leite, não leva trigo e não leva nem uma colher de açúcar." },
  { start: 434, end: 765, text: "Ainda assim, este pão cresce muito bem, fica esponjoso, dourado e com esse aroma delicioso de padaria." },
  { start: 765, end: 868, text: "Fique comigo e aprenda como fazer." },
  { start: 868, end: 1219, text: "Este é o pão ideal para pessoas que querem cuidar dos seus níveis de açúcar e querem comer todos os dias sem preocupação." },
  { start: 1219, end: 1392, text: "Não tem trigo, não tem açúcar, não tem farinha refinada." },
  { start: 1392, end: 1588, text: "E veja como ficou, suave, alto, douradinho e apetitoso." },
  { start: 1588, end: 1660, text: "Meu nome é Mariana Casso." },
  { start: 1660, end: 1876, text: "Sou chef e especialista em equilíbrio da glicose há mais de 12 anos." },
  { start: 1876, end: 2078, text: "Sei exatamente o doloroso que é ter que renunciar a um pão no café da manhã." },
  { start: 2078, end: 2164, text: "A inchaça, o cansaço." },
  { start: 2164, end: 2236, text: "A culpa depois de comer." },
  { start: 2236, end: 2452, text: "Por isso, escolhi cuidadosamente as 50 melhores receitas de pães artesanais." },
  { start: 2452, end: 2664, text: "As mesmas que uso com as pessoas que acompanham processos de alimentação consciente." },
  { start: 2664, end: 3016, text: "Inclui pão rápido, pão de minuto, pão de queijo gigante, pão com casquinha crocante e muitas mais opções deliciosas." },
  { start: 3016, end: 3336, text: "Todas as receitas são baixas em carboidratos, provadas e aprovadas por pessoas que precisam controlar o consumo de açúcar." },
  { start: 3336, end: 3456, text: "E cuidar da sua alimentação dia a dia." },
  { start: 3456, end: 3686, text: "E o melhor de tudo, eu envio primeiro as 50 receitas agora mesmo por WhatsApp." },
  { start: 3686, end: 3813, text: "E só pague depois o que sair do seu coração." },
  { start: 3813, end: 3900, text: "Se não gostar, não pague nada." },
  { start: 3900, end: 4236, text: "Palavra de quem já ajudou a mais de 28 mil pessoas a voltar a comer pão sem culpa e sem medo." },
  { start: 4236, end: 4377, text: "Esta oferta é válida só até hoje à meia noite." },
  { start: 4377, end: 4437, text: "Amanhã o preço sobe." },
  { start: 4437, end: 4624, text: "Clique no botão de baixo, escreva agora e envie as receitas imediatamente." },
];

const TextCaption: React.FC<{ start: number; end: number; text: string }> = ({ start, end, text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = end - start;

  const isVisible = frame >= start && frame < end;
  const progress = interpolate(frame, [start, start + 10, end - 15, end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = interpolate(progress, [0, 0.2, 0.8, 1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = spring({ fps, frame: Math.max(0, frame - start), config: { damping: 200, stiffness: 100 } });
  const scaleValue = isVisible ? interpolate(scale, [0, 1], [0.8, 1]) : 0.8;

  const translateY = spring({ fps, frame: Math.max(0, frame - start), config: { damping: 150, stiffness: 80 } });
  const yOffset = isVisible ? interpolate(translateY, [0, 1], [20, 0]) : 20;

  if (!isVisible) return null;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 80,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        opacity,
        transform: `scale(${scaleValue}) translateY(${yOffset}px)`,
      }}
    >
      <div
        style={{
          background: "rgba(0, 0, 0, 0.75)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderRadius: "16px",
          padding: "24px 48px",
          maxWidth: "80%",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
          border: "1px solid rgba(255, 255, 255, 0.15)",
        }}
      >
        <p
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: "32px",
            fontWeight: 600,
            color: "white",
            textAlign: "center",
            margin: 0,
            lineHeight: 1.4,
            textShadow: "0 2px 8px rgba(0, 0, 0, 0.5)",
          }}
        >
          {text}
        </p>
      </div>
    </div>
  );
};

const ImpactText: React.FC<{ text: string; delay?: number }> = ({ text, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = interpolate(frame, [delay, delay + 20, delay + 120, delay + 140], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = interpolate(progress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = spring({ fps, frame: Math.max(0, frame - delay), config: { damping: 150 } });

  return (
    <div
      style={{
        position: "absolute",
        top: "20%",
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          borderRadius: "24px",
          padding: "32px 64px",
          boxShadow: "0 12px 48px rgba(102, 126, 234, 0.5), 0 4px 16px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.3)",
          border: "2px solid rgba(255, 255, 255, 0.3)",
        }}
      >
        <p
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: "64px",
            fontWeight: 800,
            color: "white",
            textAlign: "center",
            margin: 0,
            textShadow: "0 4px 12px rgba(0, 0, 0, 0.4)",
            letterSpacing: "-1px",
          }}
        >
          {text}
        </p>
      </div>
    </div>
  );
};

const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = frame / durationInFrames;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 20,
        left: 50,
        right: 50,
        height: "6px",
        background: "rgba(255, 255, 255, 0.2)",
        borderRadius: "3px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${progress * 100}%`,
          height: "100%",
          background: "linear-gradient(90deg, #667eea, #764ba2)",
          borderRadius: "3px",
          boxShadow: "0 0 12px rgba(102, 126, 234, 0.6)",
          transition: "width 0.1s linear",
        }}
      />
    </div>
  );
};

const Logo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ fps, frame, config: { damping: 200, stiffness: 100 } });

  return (
    <div
      style={{
        position: "absolute",
        top: 30,
        left: 30,
        opacity: 0.9,
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          background: "rgba(0, 0, 0, 0.6)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          borderRadius: "12px",
          padding: "12px 24px",
          boxShadow: "0 4px 16px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        <p
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: "18px",
            fontWeight: 700,
            color: "white",
            margin: 0,
            textShadow: "0 2px 4px rgba(0, 0, 0, 0.3)",
          }}
        >
          Receitas Mariana Casso
        </p>
      </div>
    </div>
  );
};

const CTAButton: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const showAt = durationInFrames - 180;
  const isVisible = frame >= showAt;

  const progress = interpolate(frame, [showAt, showAt + 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const scale = spring({ fps, frame: Math.max(0, frame - showAt), config: { damping: 150 } });

  const pulse = interpolate(frame, [0, 30, 60], [1, 1.05, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  if (!isVisible) return null;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 160,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: progress,
        transform: `scale(${scale * pulse})`,
      }}
    >
      <div
        style={{
          background: "linear-gradient(135deg, #00c853 0%, #00e676 100%)",
          borderRadius: "50px",
          padding: "24px 64px",
          boxShadow: "0 8px 32px rgba(0, 200, 83, 0.5), 0 4px 16px rgba(0, 0, 0, 0.3), inset 0 2px 0 rgba(255, 255, 255, 0.3)",
          border: "2px solid rgba(255, 255, 255, 0.4)",
          cursor: "pointer",
        }}
      >
        <p
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: "28px",
            fontWeight: 800,
            color: "white",
            margin: 0,
            textShadow: "0 2px 8px rgba(0, 0, 0, 0.3)",
            textTransform: "uppercase",
            letterSpacing: "2px",
          }}
        >
          Quero Receitas Agora
        </p>
      </div>
    </div>
  );
};

export const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const introProgress = interpolate(frame, [0, 30, 150], [0, 1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const introOpacity = interpolate(introProgress, [0, 0.5, 1], [0, 1, 1]);

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at 30% 20%, rgba(102, 126, 234, 0.3) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(118, 75, 162, 0.3) 0%, transparent 50%)",
          opacity: introOpacity,
        }}
      />

      <Sequence from={0} durationInFrames={178}>
        <ImpactText text="3 INGREDIENTES" />
      </Sequence>

      <Sequence from={178} durationInFrames={256}>
        <ImpactText text="SEM AÇÚCAR" delay={0} />
      </Sequence>

      <Sequence from={1219} durationInFrames={173}>
        <ImpactText text="LOW CARB" />
      </Sequence>

      <Sequence from={3016} durationInFrames={320}>
        <ImpactText text="50 RECEITAS" />
      </Sequence>

      <Sequence from={3900} durationInFrames={336}>
        <ImpactText text="28 MIL+ PESSOAS" />
      </Sequence>

      <Sequence from={4236} durationInFrames={201}>
        <ImpactText text="OFERTA POR TEMPO LIMITADO" />
      </Sequence>

      {segments.map((seg, i) => (
        <Sequence key={i} from={seg.start} durationInFrames={seg.end - seg.start}>
          <TextCaption start={0} end={seg.end - seg.start} text={seg.text} />
        </Sequence>
      ))}

      <Logo />
      <CTAButton />
      <ProgressBar />
    </AbsoluteFill>
  );
};