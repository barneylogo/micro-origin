import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Heart } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { useNavigate } from "react-router-dom";
import { SpaceSelectionModal } from "./SpaceSelectionModal";

interface CorporateFavoritesTabProps {
  favorites: string[];
  allArtworksForCorporate: any[];
  handleRemoveFavorite: (id: string) => void;
  setActiveTab: (tab: string) => void;
}

export function CorporateFavoritesTab({
  favorites,
  allArtworksForCorporate,
  handleRemoveFavorite,
  setActiveTab
}: CorporateFavoritesTabProps) {
  const navigate = useNavigate();
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [selectedArtworkId, setSelectedArtworkId] = useState<number | null>(null);

  // 通常のお気に入り作品を取得（ID型の柔軟な比較）
  const favoriteArtworks = allArtworksForCorporate.filter(artwork => 
    favorites.includes(String(artwork.id)) || favorites.includes(artwork.id)
  );
  
  console.log("🟣 CorporateFavoritesTab: お気に入り作品のフィルタリング", { 
    favorites, 
    allArtworksCount: allArtworksForCorporate.length,
    filteredCount: favoriteArtworks.length,
    sampleArtworkIds: allArtworksForCorporate.slice(0, 3).map(a => ({ id: a.id, type: typeof a.id }))
  });

  // 両方が空の場合
  if (favoriteArtworks.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-red-500" />
                  お気に入り作品
                </CardTitle>
                <CardDescription>お気に入りに追加した作品から展示する作品を選べます</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 mb-4">お気に入りに追加された作品はありません</p>
              <Button variant="outline" onClick={() => setActiveTab("recommended")}>
                作品一覧を見る
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-red-500" />
                お気に入り作品
              </CardTitle>
              <CardDescription>
                作品画像をクリックするとスペースでの展示イメージを確認できます
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-8">
            {/* 通常のお気に入り */}
            {favoriteArtworks.length > 0 && (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {favoriteArtworks.map((artwork) => (
                    <motion.div
                      key={artwork.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className="group"
                    >
                      <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                        <div 
                          className="aspect-square relative overflow-hidden cursor-pointer"
                          onClick={() => {
                            setSelectedArtworkId(artwork.id);
                            setPreviewModalOpen(true);
                          }}
                        >
                          <ImageWithFallback
                            src={artwork.image}
                            alt={artwork.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveFavorite(String(artwork.id));
                            }}
                            className="absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-md"
                          >
                            <Heart className="w-5 h-5 fill-red-500 text-red-500" />
                          </button>
                        </div>
                        <CardContent className="p-4 space-y-3">
                          <div>
                            <h3 className="font-medium text-primary mb-1">{artwork.title}</h3>
                            <p className="text-sm text-gray-600">{artwork.artist}</p>
                          </div>
                          <div className="space-y-1 text-sm text-gray-600">
                            <p>{artwork.size.width} × {artwork.size.height} cm</p>
                            <p>{artwork.technique}</p>
                          </div>
                          <div className="pt-2">
                            <p className="text-lg font-medium text-primary mb-3">
                              {artwork.price}
                            </p>
                            <Button
                              variant="outline"
                              className="w-full"
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/artwork/${artwork.id}`);
                              }}
                            >
                              この作品を展示する
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
      <SpaceSelectionModal
        open={previewModalOpen}
        onOpenChange={setPreviewModalOpen}
        artworkId={selectedArtworkId || 0}
      />
    </motion.div>
  );
}