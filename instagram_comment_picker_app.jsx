import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function App() {
  const [comments, setComments] = useState("");
  const [winners, setWinners] = useState([]);
  const [count, setCount] = useState(1);

  const pickWinners = () => {
    const list = comments
      .split("\n")
      .map((c) => c.trim())
      .filter((c) => c.length > 0);

    const shuffled = [...list].sort(() => 0.5 - Math.random());
    setWinners(shuffled.slice(0, count));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <Card className="w-full max-w-2xl shadow-xl rounded-2xl">
        <CardContent className="p-6 space-y-4">
          <h1 className="text-2xl font-bold text-center">
            Instagram Comment Picker 🎉
          </h1>

          <textarea
            className="w-full h-40 p-3 border rounded-xl"
            placeholder="Paste comments here (one per line)..."
            value={comments}
            onChange={(e) => setComments(e.target.value)}
          />

          <div className="flex items-center gap-3">
            <input
              type="number"
              min="1"
              className="w-24 p-2 border rounded-lg"
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
            />
            <span className="text-sm text-gray-600">
              Number of winners
            </span>
          </div>

          <Button className="w-full" onClick={pickWinners}>
            Pick Winner(s)
          </Button>

          {winners.length > 0 && (
            <div className="bg-gray-50 p-4 rounded-xl">
              <h2 className="font-semibold mb-2">Winners:</h2>
              <ul className="list-disc pl-5">
                {winners.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
