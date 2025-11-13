"use client";

import { useState, useMemo } from "react";
import { NFT } from "@/types/nft";
import { mockNFTs } from "@/data/mock-nfts";
import { NFTCard } from "@/components/nft-card";
import { NFTDetailModal } from "@/components/nft-detail-modal";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal, ShoppingBag, TrendingUp } from "lucide-react";
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseEther } from "viem";

export default function MarketplacePage() {
  const { address } = useAccount();
  const [selectedNFT, setSelectedNFT] = useState<NFT | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCurrency, setFilterCurrency] = useState<"ALL" | "CELO" | "cUSD">("ALL");
  const [sortBy, setSortBy] = useState<"price-low" | "price-high" | "name">("name");

  // Filter and sort NFTs
  const filteredNFTs = useMemo(() => {
    let filtered = mockNFTs.filter((nft) => {
      const matchesSearch =
        nft.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        nft.collection.toLowerCase().includes(searchQuery.toLowerCase()) ||
        nft.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCurrency =
        filterCurrency === "ALL" || nft.currency === filterCurrency;

      return matchesSearch && matchesCurrency && nft.isListed;
    });

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return parseFloat(a.price) - parseFloat(b.price);
        case "price-high":
          return parseFloat(b.price) - parseFloat(a.price);
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    return filtered;
  }, [mockNFTs, searchQuery, filterCurrency, sortBy]);

  const handleBuyNFT = async (nft: NFT) => {
    if (!address) {
      alert("Please connect your wallet first");
      return;
    }

    // This is a placeholder - you would integrate with your actual NFT contract
    alert(`Buying ${nft.name} for ${nft.price} ${nft.currency}\n\nThis would trigger a smart contract transaction in production.`);
    setSelectedNFT(null);
  };

  // Calculate stats
  const stats = useMemo(() => {
    const totalVolume = mockNFTs.reduce(
      (sum, nft) => sum + parseFloat(nft.price),
      0
    );
    const floorPrice = Math.min(...mockNFTs.map((nft) => parseFloat(nft.price)));
    const listedCount = mockNFTs.filter((nft) => nft.isListed).length;

    return { totalVolume: totalVolume.toFixed(0), floorPrice: floorPrice.toFixed(0), listedCount };
  }, []);

  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="relative py-12 lg:py-16 border-b bg-gradient-to-b from-primary/5 to-background">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-sm font-medium bg-primary/10 text-primary rounded-full border border-primary/20">
              <ShoppingBag className="h-4 w-4" />
              NFT Marketplace
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
              Discover, Collect, and Sell{" "}
              <span className="text-primary">Extraordinary NFTs</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
              Explore the world's premier NFT marketplace on Celo. Fast transactions, low fees, and an amazing community.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-2xl">
              <div className="p-4 rounded-lg bg-background border border-border">
                <p className="text-2xl font-bold text-primary">
                  {stats.listedCount}
                </p>
                <p className="text-sm text-muted-foreground">Items Listed</p>
              </div>
              <div className="p-4 rounded-lg bg-background border border-border">
                <p className="text-2xl font-bold text-primary">
                  {stats.floorPrice}
                </p>
                <p className="text-sm text-muted-foreground">Floor Price</p>
              </div>
              <div className="p-4 rounded-lg bg-background border border-border">
                <p className="text-2xl font-bold text-primary">
                  {stats.totalVolume}
                </p>
                <p className="text-sm text-muted-foreground">Total Volume</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marketplace Section */}
      <section className="py-12">
        <div className="container px-4 mx-auto max-w-7xl">
          {/* Search and Filters */}
          <div className="mb-8 space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <input
                type="text"
                placeholder="Search NFTs, collections..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">
                  Filters:
                </span>
              </div>

              {/* Currency Filter */}
              <div className="flex gap-2">
                <Button
                  variant={filterCurrency === "ALL" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterCurrency("ALL")}
                >
                  All
                </Button>
                <Button
                  variant={filterCurrency === "CELO" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterCurrency("CELO")}
                >
                  CELO
                </Button>
                <Button
                  variant={filterCurrency === "cUSD" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterCurrency("cUSD")}
                >
                  cUSD
                </Button>
              </div>

              <div className="h-6 w-px bg-border" />

              {/* Sort Options */}
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">
                  Sort:
                </span>
              </div>

              <div className="flex gap-2">
                <Button
                  variant={sortBy === "name" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSortBy("name")}
                >
                  Name
                </Button>
                <Button
                  variant={sortBy === "price-low" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSortBy("price-low")}
                >
                  Price: Low to High
                </Button>
                <Button
                  variant={sortBy === "price-high" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSortBy("price-high")}
                >
                  Price: High to Low
                </Button>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-muted-foreground">
              <span className="font-semibold text-foreground">
                {filteredNFTs.length}
              </span>{" "}
              items found
            </p>
          </div>

          {/* NFT Grid */}
          {filteredNFTs.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredNFTs.map((nft) => (
                <NFTCard
                  key={nft.id}
                  nft={nft}
                  onSelect={setSelectedNFT}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <ShoppingBag className="mx-auto h-16 w-16 text-muted-foreground/50 mb-4" />
              <h3 className="text-xl font-semibold mb-2">No NFTs found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filters
              </p>
            </div>
          )}
        </div>
      </section>

      {/* NFT Detail Modal */}
      <NFTDetailModal
        nft={selectedNFT}
        isOpen={!!selectedNFT}
        onClose={() => setSelectedNFT(null)}
        onBuy={handleBuyNFT}
      />
    </main>
  );
}
