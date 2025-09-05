interface DayFilterProps {
  selectedDays: string[];
  onDaySelect: (day: string) => void;
}

const days = ["ALL", "MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

export const DayFilter = ({ selectedDays, onDaySelect }: DayFilterProps) => {
  return (
    <div>
      <span className="inline-block text-gray-500 text-sm mb-3">
        FILTER PEERS AVAILABLE ON:
      </span>
      <div className="flex gap-2 flex-wrap mb-8">
        {days.map((day) => {
          const isActive = selectedDays.includes(day);
          return (
            <button
              key={day}
              className={`px-4 py-2 rounded font-semibold ${
                isActive
                  ? "bg-(--secondary) text-white"
                  : "bg-gray-100 hover:bg-gray-200 text-black"
              }`}
              onClick={() => onDaySelect(day)}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
};
