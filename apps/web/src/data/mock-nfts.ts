import { NFT } from "@/types/nft";

export const mockNFTs: NFT[] = [
  {
    id: "1",
    name: "Ape Club #4201",
    description: "Rare golden ape from the exclusive Ape Club collection. Diamond hands only.",
    image: "https://picsum.photos/seed/ape1/500/500",
    price: "50",
    currency: "CELO",
    owner: "0x1234...5678",
    creator: "0xabcd...efgh",
    collection: "Ape Club",
    isListed: true,
    attributes: [
      { trait_type: "Background", value: "Gold" },
      { trait_type: "Eyes", value: "Laser" },
      { trait_type: "Rarity", value: "Legendary" }
    ]
  },
  {
    id: "2",
    name: "Cool Cat #7890",
    description: "Vibing cool cat with shades. Part of the viral Cool Cats collection.",
    image: "https://picsum.photos/seed/cat1/500/500",
    price: "25",
    currency: "cUSD",
    owner: "0x2345...6789",
    creator: "0xbcde...fghi",
    collection: "Cool Cats",
    isListed: true,
    attributes: [
      { trait_type: "Hat", value: "Backwards Cap" },
      { trait_type: "Face", value: "Sunglasses" },
      { trait_type: "Vibe", value: "Chill" }
    ]
  },
  {
    id: "3",
    name: "Crypto Punk #3945",
    description: "OG pixel punk from 2017. One of the first NFT collections ever.",
    image: "https://picsum.photos/seed/punk1/500/500",
    price: "100",
    currency: "CELO",
    owner: "0x3456...7890",
    creator: "0xcdef...ghij",
    collection: "Crypto Punks",
    isListed: true,
    attributes: [
      { trait_type: "Type", value: "Alien" },
      { trait_type: "Accessory", value: "3D Glasses" },
      { trait_type: "Rarity Score", value: 98 }
    ]
  },
  {
    id: "4",
    name: "Doodle #5623",
    description: "Colorful hand-drawn doodle. Community-driven and fun!",
    image: "https://picsum.photos/seed/doodle1/500/500",
    price: "12",
    currency: "cUSD",
    owner: "0x4567...8901",
    creator: "0xdefg...hijk",
    collection: "Doodles",
    isListed: true,
    attributes: [
      { trait_type: "Head", value: "Rainbow" },
      { trait_type: "Expression", value: "Happy" },
      { trait_type: "Background", value: "Gradient" }
    ]
  },
  {
    id: "5",
    name: "Azuki #8912",
    description: "Anime-inspired collectible from the Azuki collection.",
    image: "https://picsum.photos/seed/azuki1/500/500",
    price: "35",
    currency: "CELO",
    owner: "0x5678...9012",
    creator: "0xefgh...ijkl",
    collection: "Azuki",
    isListed: true,
    attributes: [
      { trait_type: "Clothing", value: "Hoodie" },
      { trait_type: "Hair", value: "Blue Spikes" },
      { trait_type: "Special", value: "Katana" }
    ]
  },
  {
    id: "6",
    name: "Moonbird #2341",
    description: "Exclusive owl NFT with membership perks. Hoot hoot!",
    image: "https://picsum.photos/seed/moon1/500/500",
    price: "45",
    currency: "CELO",
    owner: "0x6789...0123",
    creator: "0xfghi...jklm",
    collection: "Moonbirds",
    isListed: true,
    attributes: [
      { trait_type: "Background", value: "Purple" },
      { trait_type: "Eyes", value: "Diamond" },
      { trait_type: "Beak", value: "Gold" }
    ]
  }
];
