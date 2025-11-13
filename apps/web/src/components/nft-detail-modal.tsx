"use client";

import { NFT } from "@/types/nft";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { ShoppingCart, Tag, User, Sparkles, ExternalLink } from "lucide-react";
import { useState } from "react";
import { useAccount } from "wagmi";

interface NFTDetailModalProps {
  nft: NFT | null;
  isOpen: boolean;
  onClose: () => void;
  onBuy?: (nft: NFT) => void;
}

export function NFTDetailModal({
  nft,
  isOpen,
  onClose,
  onBuy,
}: NFTDetailModalProps) {
  const { address } = useAccount();
  const [imageError, setImageError] = useState(false);

  if (!nft) return null;

  const isOwner = address?.toLowerCase() === nft.owner.toLowerCase();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{nft.name}</DialogTitle>
          <DialogDescription className="flex items-center gap-2 text-base">
            <Tag className="w-4 h-4" />
            {nft.collection}
          </DialogDescription>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-6 mt-4">
          {/* Left Column - Image */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-lg overflow-hidden border border-border bg-muted">
              {!imageError ? (
                <Image
                  src={nft.image}
                  alt={nft.name}
                  fill
                  className="object-cover"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5">
                  <ShoppingCart className="w-24 h-24 text-primary/40" />
                </div>
              )}
            </div>

            {/* Attributes */}
            {nft.attributes && nft.attributes.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-semibold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  Attributes
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {nft.attributes.map((attr, index) => (
                    <div
                      key={index}
                      className="p-3 rounded-lg bg-muted border border-border hover:border-primary/50 transition-colors"
                    >
                      <p className="text-xs text-muted-foreground mb-1">
                        {attr.trait_type}
                      </p>
                      <p className="font-semibold text-sm">{attr.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Details */}
          <div className="space-y-6">
            {/* Description */}
            <div>
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-muted-foreground leading-relaxed">
                {nft.description}
              </p>
            </div>

            {/* Price */}
            <div className="p-4 rounded-lg bg-muted border border-border">
              <p className="text-sm text-muted-foreground mb-1">Current Price</p>
              <p className="text-3xl font-bold">
                {nft.price}{" "}
                <span className="text-xl text-primary">{nft.currency}</span>
              </p>
            </div>

            {/* Owner & Creator Info */}
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Owner</span>
                </div>
                <span className="font-mono text-sm font-medium">
                  {nft.owner.slice(0, 6)}...{nft.owner.slice(-4)}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Creator</span>
                </div>
                <span className="font-mono text-sm font-medium">
                  {nft.creator.slice(0, 6)}...{nft.creator.slice(-4)}
                </span>
              </div>
            </div>

            {/* Status Badge */}
            {nft.isListed && (
              <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 text-center">
                <p className="text-sm font-medium text-primary">
                  Listed for Sale
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-2 pt-4">
              {!isOwner && nft.isListed && address && (
                <Button
                  size="lg"
                  className="w-full"
                  onClick={() => onBuy?.(nft)}
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Buy Now for {nft.price} {nft.currency}
                </Button>
              )}

              {isOwner && (
                <div className="p-4 rounded-lg bg-primary/10 border border-primary/20 text-center">
                  <p className="text-sm font-medium text-primary">
                    You own this NFT
                  </p>
                </div>
              )}

              {!address && nft.isListed && (
                <div className="p-4 rounded-lg bg-muted border border-border text-center">
                  <p className="text-sm text-muted-foreground">
                    Connect your wallet to purchase
                  </p>
                </div>
              )}

              <Button
                variant="outline"
                size="lg"
                className="w-full"
                onClick={() => {
                  window.open(
                    `https://explorer.celo.org/mainnet/token/${nft.id}`,
                    "_blank"
                  );
                }}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                View on Explorer
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
