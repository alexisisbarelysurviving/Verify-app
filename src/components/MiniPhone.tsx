export default function MiniPhone({ children }: { children: React.ReactNode }) {
  return (
    <div className="l-phone" aria-hidden="true">
      <div className="l-screen">
        <div className="l-isl" />
        {children}
      </div>
    </div>
  );
}
