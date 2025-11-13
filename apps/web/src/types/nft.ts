export interface NFT {
  id: string;
  name: string;
  description: string;
  image: string;
  price: string;
  currency: "CELO" | "cUSD";
  owner: string;
  creator: string;
  collection: string;
  isListed: boolean;
  attributes?: NFTAttribute[];
}

export interface NFTAttribute {
  trait_type: string;
  value: string | number;
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  image: string;
  floorPrice: string;
  totalVolume: string;
  itemCount: number;
}
