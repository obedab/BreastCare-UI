import { Sidebar } from "./components/layout/Sidebar";

export function App() {
  return (
    <div className="min-h-dvh lg:pl-[238px]">
      <Sidebar />
      <main className="p-10">
        <h1 className="text-4xl font-bold">BreastCare AI</h1>
        <p className="mt-2 text-muted">
          Click the menu: the blue highlight should move.
        </p>
      </main>
    </div>
  );
}
