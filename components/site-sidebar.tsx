export function PageFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="desk">
      <div className="desk-main">{children}</div>
    </div>
  );
}
