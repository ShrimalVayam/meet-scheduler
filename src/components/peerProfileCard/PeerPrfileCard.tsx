import type { PeerCardProps } from "./types";

export const PeerCard = ({
  image,
  name,
  status,
  availableOn,
  sessionsBooked,
  experience,
  location,
  platforms,
}: PeerCardProps) => {
  function getInitials(name: string) {
    if (!name) return "";
    const parts = name.split(" ");

    return parts
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 w-full max-w-xs flex flex-col items-start">
      <div></div>
      <div className="flex items-center mb-4">
        {image ? (
          <img
            src={image}
            alt={getInitials(name)}
            className="w-16 h-16 rounded-full object-cover mr-4"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center mr-4">
            <span className="text-lg font-semibold text-gray-500">
              {getInitials(name)}
            </span>
          </div>
        )}
        <div>
          <div className="text-xl font-bold text-gray-700">{name}</div>
          <div className="text-sm text-gray-500">{status}</div>
        </div>
      </div>
      <div className="text-xs font-bold text-gray-400 mt-2 mb-2">ABOUT ME</div>
      <div className="text-sm text-gray-700 mb-4 leading-6">
        I am a seasoned product manager with extensive experience in interview
        preparation.
      </div>
      <ul className="text-sm text-gray-700 space-y-2 mb-4 w-full">
        <li className="flex items-center">
          <span className="mr-2 my-0.5">📅</span> Available on {availableOn}
        </li>
        <li className="flex items-center">
          <span className="mr-2 my-0.5">🌐</span> Targeting {platforms}
        </li>
        <li className="flex items-center">
          <span className="mr-2 my-0.5">✅</span> {sessionsBooked} sessions
          booked
        </li>
        <li className="flex items-center">
          <span className="mr-2 my-0.5">🎓</span> {experience} years of
          experience
        </li>
        <li className="flex items-center">
          <span className="mr-2 my-0.5">📍</span> {location}
        </li>
      </ul>
      <hr className="border-gray-300 my-4 w-4/5 mx-auto" />
      <div className="w-full flex justify-center">
        <button className="text-(--secondary) font-bold py-2 mt-auto">
          BOOK ME
        </button>
      </div>
    </div>
  );
};
