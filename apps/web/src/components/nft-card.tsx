"use client";

import { NFT } from "@/types/nft";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import { Heart, ShoppingCart } from "lucide-react";
import { useState } from "react";

interface NFTCardProps {
  nft: NFT;
  onSelect: (nft: NFT) => void;
}

export function NFTCard({ nft, onSelect }: NFTCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <Card
      className="group cursor-pointer overflow-hidden border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1"
      onClick={() => onSelect(nft)}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        {!imageError ? (
          <Image
            src={nft.image}
            alt={nft.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5">
            <ShoppingCart className="w-16 h-16 text-primary/40" />
          </div>
        )}

        {/* Like Button */}
        <button
          className="absolute top-3 right-3 p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors z-10"
          onClick={(e) => {
            e.stopPropagation();
            setIsLiked(!isLiked);
          }}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isLiked ? "fill-red-500 text-red-500" : "text-foreground/70"
            }`}
          />
        </button>

        {/* Collection Badge */}
        <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-background/90 backdrop-blur-sm border border-border/50">
          <p className="text-xs font-medium text-foreground/80">
            {nft.collection}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Name and ID */}
        <div>
          <h3 className="font-semibold text-lg text-foreground truncate group-hover:text-primary transition-colors">
            {nft.name}
          </h3>
          <p className="text-sm text-muted-foreground truncate">
            {nft.description}
          </p>
        </div>

        {/* Price and Status */}
        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <div>
            <p className="text-xs text-muted-foreground mb-0.5">Price</p>
            <p className="font-bold text-lg text-foreground">
              {nft.price}{" "}
              <span className="text-sm font-medium text-primary">
                {nft.currency}
              </span>
            </p>
          </div>

          {nft.isListed && (
            <div className="px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20">
              <p className="text-xs font-medium text-primary">Listed</p>
            </div>
          )}
        </div>

        {/* Owner Info */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Owner: {nft.owner.slice(0, 6)}...{nft.owner.slice(-4)}</span>
        </div>
      </div>
    </Card>
  );
}
