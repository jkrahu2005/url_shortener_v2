function GradientBackground() {
  return (
    <>
      {/* Subtle architectural dot pattern */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-[size:28px_28px] opacity-60"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-base-200/80 via-transparent to-base-200/80"
      />
    </>
  );
}

export default GradientBackground;