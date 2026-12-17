const COLORS = [
  "bg-navy",
  "bg-nav-active",
  "bg-tab",
  "bg-ribbon",
  "bg-benign",
  "bg-malignant",
];

export function App() {
  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold">BreastCare AI</h1>
      <p className="mt-2 text-muted">Our design colors are working.</p>
      <div className="mt-6 flex gap-3">
        {COLORS.map((color) => (
          <div key={color} className={`size-16 rounded-xl ${color}`} />
        ))}
      </div>
    </main>
  );
}
