// Game-specific placeholder images with gradients and styling
export const useGameImage = () => {
  const gameStyles: Record<string, { gradient: string; icon: string; color: string }> = {
    "Valorant": {
      gradient: "from-red-600 via-red-500 to-pink-500",
      icon: "V",
      color: "#ff4655",
    },
    "League of Legends": {
      gradient: "from-blue-700 via-blue-600 to-cyan-500",
      icon: "L",
      color: "#c89b3c",
    },
    "CS2": {
      gradient: "from-yellow-600 via-orange-500 to-amber-500",
      icon: "CS",
      color: "#f5a623",
    },
    "Fortnite": {
      gradient: "from-purple-700 via-violet-600 to-blue-500",
      icon: "FN",
      color: "#9d4dbb",
    },
    "Genshin Impact": {
      gradient: "from-cyan-600 via-teal-500 to-emerald-400",
      icon: "GI",
      color: "#00c2ff",
    },
    "Apex Legends": {
      gradient: "from-red-700 via-red-600 to-orange-500",
      icon: "AL",
      color: "#cd3333",
    },
    "Overwatch 2": {
      gradient: "from-orange-500 via-amber-400 to-yellow-300",
      icon: "OW",
      color: "#fa9c1e",
    },
    "Roblox": {
      gradient: "from-rose-600 via-pink-500 to-red-400",
      icon: "R",
      color: "#e2231a",
    },
    "Minecraft": {
      gradient: "from-green-700 via-lime-600 to-emerald-500",
      icon: "MC",
      color: "#62b344",
    },
    "GTA V Online": {
      gradient: "from-green-600 via-emerald-500 to-teal-400",
      icon: "V",
      color: "#5baf4b",
    },
    "Call of Duty": {
      gradient: "from-gray-800 via-gray-700 to-gray-500",
      icon: "CoD",
      color: "#ffffff",
    },
    "PUBG": {
      gradient: "from-yellow-700 via-amber-600 to-orange-400",
      icon: "PG",
      color: "#f2a900",
    },
    "Dota 2": {
      gradient: "from-red-800 via-red-700 to-orange-600",
      icon: "D2",
      color: "#be1e2d",
    },
    "Rocket League": {
      gradient: "from-blue-600 via-indigo-500 to-purple-500",
      icon: "RL",
      color: "#0078f2",
    },
    "EA FC 25": {
      gradient: "from-green-500 via-emerald-400 to-lime-400",
      icon: "FC",
      color: "#00ff87",
    },
    "Mobile Legends": {
      gradient: "from-blue-700 via-indigo-600 to-violet-500",
      icon: "ML",
      color: "#4f73d9",
    },
    "Honkai Star Rail": {
      gradient: "from-indigo-700 via-violet-600 to-purple-500",
      icon: "HSR",
      color: "#6c5ce7",
    },
    "Clash of Clans": {
      gradient: "from-yellow-500 via-amber-400 to-green-500",
      icon: "CoC",
      color: "#f7b731",
    },
    "Clash Royale": {
      gradient: "from-blue-600 via-sky-500 to-cyan-400",
      icon: "CR",
      color: "#1fa0e2",
    },
  };

  const getGameStyle = (game: string) => {
    return gameStyles[game] || {
      gradient: "from-primary-600 via-primary-500 to-primary-400",
      icon: game.charAt(0).toUpperCase(),
      color: "#3b82f6",
    };
  };

  return { getGameStyle };
};
