import { useEffect, useState } from "react";
import "./App.css";
import { DayFilter } from "./components/dayFilter/DayFilter";
import { Header } from "./components/header/Header";
import { PeerCard } from "./components/peerProfileCard/PeerPrfileCard";

interface Peer {
  name: string;
  image?: string;
  last_login: string;
  availability: { start: string; end: string }[];
  sessions: number;
  years_of_experience: number;
  location: string;
  companies: string[];
}

function App() {
  const [peers, setPeers] = useState<Peer[]>([]);
  const [selectedDays, setSelectedDays] = useState<string[]>(["ALL"]);

  useEffect(() => {
    const fetchPeers = async () => {
      try {
        const response = await fetch(
          "https://cdn.shopify.com/s/files/1/0417/7869/files/peers.json"
        );
        const data = await response.json();
        setPeers(data);
      } catch (error) {
        console.error("Failed to fetch peers", error);
      }
    };

    fetchPeers();
  }, []);

  const handleDaySelect = (day: string) => {
    if (day === "ALL") {
      setSelectedDays(["ALL"]);
    } else {
      setSelectedDays((prev) => {
        const withoutAll = prev.filter((d) => d !== "ALL");

        if (prev.includes(day)) {
          const filtered = withoutAll.filter((d) => d !== day);
          return filtered.length === 0 ? ["ALL"] : filtered;
        } else {
          return [...withoutAll, day];
        }
      });
    }
  };

  const getDayString = (date: Date) =>
    date.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();

  const formatAvailableDays = (availability: Peer["availability"]) => {
    if (!availability || availability.length === 0) return [];
    const daysSet = new Set<string>();
    availability.forEach(({ start }) => {
      const date = new Date(start);
      daysSet.add(
        date.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase()
      );
    });
    return Array.from(daysSet);
  };

  const filteredPeers = peers.filter((peer) => {
    if (selectedDays.includes("ALL")) return true;

    return peer.availability.some(({ start, end }) => {
      const startTime = new Date(start);
      const endTime = new Date(end);
      const durationMs = endTime.getTime() - startTime.getTime();
      const durationHours = durationMs / (1000 * 60 * 60);

      if (durationHours < 1) return false;

      const day = getDayString(startTime);
      return selectedDays.includes(day);
    });
  });

  return (
    <>
      <Header />
      <main className="min-h-screen bg-(--primary) mx-auto">
        <section className="flex flex-col px-10 sm:px-20 gap-x-4 pb-20">
          <span className="text-xl mt-7 mb-4 font-bold">
            Hi Patrick, schedule your next practice session with a peer
          </span>
          <DayFilter
            selectedDays={selectedDays}
            onDaySelect={handleDaySelect}
          />
          <div className="flex flex-wrap gap-6">
            {filteredPeers.length > 0 ? (
              filteredPeers.map((peer) => (
                <PeerCard
                  key={peer.name}
                  image={peer.image || ""}
                  name={peer.name}
                  status={peer.last_login}
                  availableOn={formatAvailableDays(peer.availability).join(
                    ", "
                  )}
                  sessionsBooked={peer.sessions}
                  experience={peer.years_of_experience}
                  location={peer.location}
                  platforms={peer.companies.join(", ")}
                />
              ))
            ) : (
              <div>No peers available for {selectedDays.join(", ")}</div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
