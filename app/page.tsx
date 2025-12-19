import TypeField from "./components/typeField";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-8">Touch Typing Learning</h1>
      <div className="p-8 border rounded-lg shadow-lg">
        <div className="text-xl text-gray-500"><TypeField /></div>
        
      </div>
    </main>
  );
}
