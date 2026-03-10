// Real gaming images from Unsplash (free to use)
// Each game has multiple images for variety

const images = {
  "Valorant": [
    "https://images.unsplash.com/photo-1542751371-adc38448a05e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1636036824578-d0d300a4effb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1587095951604-b9d924a3fda0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  ],
  "League of Legends": [
    "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1511512578047-dfb367046420?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  ],
  "CS2": [
    "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1636487409974-d494e719d749?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1633545495735-25df17fb9f31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  ],
  "Fortnite": [
    "https://images.unsplash.com/photo-1589241062272-c0a000072dfa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1560419015-7c427e8ae5ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  ],
  "Genshin Impact": [
    "https://images.unsplash.com/photo-1640955014216-75201056c829?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1586245510994-1ba3fb3a5ef2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1556537570-231ead2a4009?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  ],
  "Apex Legends": [
    "https://images.unsplash.com/photo-1593305841991-05c297ba4575?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1542751110-97427bbecf20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1548686304-5c3be888a00b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  ],
  "Overwatch 2": [
    "https://images.unsplash.com/photo-1550745165-9bc0b252726f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1586182987320-4f376d39d787?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1633545505446-586bf83717f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  ],
  "Roblox": [
    "https://images.unsplash.com/photo-1602610411365-76e8c2a88e18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1592840496694-26d035b52b48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1602610417432-b740fd022834?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  ],
  "Minecraft": [
    "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1573053986275-840ffc7cc685?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1554213352-5ffe6534af08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  ],
  "GTA V Online": [
    "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1486572788966-cfd3df1f5b42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  ],
  "Call of Duty": [
    "https://images.unsplash.com/photo-1558008258-3256797b43f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1548686304-89d188a80029?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1598550487031-0898b4852123?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  ],
  "PUBG": [
    "https://images.unsplash.com/photo-1558008258-7ff8888b42b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1636036769389-343bb250f013?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  ],
  "Dota 2": [
    "https://images.unsplash.com/photo-1636487658576-006362feb9ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1636488363142-d5f670129ef4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1581310118098-898fd1e56f23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  ],
  "Rocket League": [
    "https://images.unsplash.com/photo-1590828211689-9b3474ef7fa3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1584743371682-20c52f3abd51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1648597003966-f800d34bbfd9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  ],
  "EA FC 25": [
    "https://images.unsplash.com/photo-1659078376390-522942f109ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1659078376395-e17f6f850c24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1586418328152-c61f282202c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  ],
  "Mobile Legends": [
    "https://images.unsplash.com/photo-1669901802193-348f865ac3b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1672615896308-c3bbe2e5f9d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1665592512676-840f7b669aeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  ],
  "Honkai Star Rail": [
    "https://images.unsplash.com/photo-1585844621420-c0c2f393ab71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1559833415-adb072aad67d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1559751853-889b598768b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  ],
  "Clash of Clans": [
    "https://images.unsplash.com/photo-1726420530554-b404393449d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1727846990874-a0e0503d9dde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1729160731582-edcf5995cc3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  ],
  "Clash Royale": [
    "https://images.unsplash.com/photo-1757774636742-0a5dc7e5c07a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1759171052927-83f3b3a72b2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    "https://images.unsplash.com/photo-1759700524695-80eea58de687?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  ],
};

export function getImagesForGame(game) {
  return images[game] || images["Valorant"];
}

export default images;
