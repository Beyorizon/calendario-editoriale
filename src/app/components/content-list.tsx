import { ContentEntry, PostType, FormatType, ObjectiveType, ContentStatus } from "./content-dialog";
import { format } from "date-fns";
import { Badge } from "./ui/badge";
import { Instagram, Facebook } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Pencil, Trash2 } from "lucide-react";

interface ContentListProps {
  entries: ContentEntry[];
  onEdit: (entry: ContentEntry) => void;
  onDelete: (id: string) => void;
}

const getPlatformIcon = (platform: PostType) => {
  switch (platform) {
    case "instagram":
      return <Instagram className="h-4 w-4" />;
    case "facebook":
      return <Facebook className="h-4 w-4" />;
    case "tiktok":
      return <span className="text-sm font-bold">TT</span>;
    case "linkedin":
      return <span className="text-sm font-bold">in</span>;
    case "twitter":
      return <span className="text-sm font-bold">𝕏</span>;
  }
};

const platformLabels: Record<PostType, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
  linkedin: "LinkedIn",
  twitter: "Twitter/X",
};

const formatLabels: Record<FormatType, string> = {
  reel: "🎬 Reel",
  carosello: "📸 Carosello",
  statico: "📷 Statico",
  storia: "⭕ Storia",
  video: "🎥 Video",
};

const objectiveLabels: Record<ObjectiveType, string> = {
  awareness: "Awareness",
  emozione: "Emozione",
  credibilita: "Credibilità",
  prodotto: "Prodotto",
  informativo: "Informativo",
  engagement: "Engagement",
  conversione: "Conversione",
  traffico: "Traffico",
  community: "Community",
};

const statusVariants: Record<ContentStatus, "default" | "secondary" | "outline"> = {
  draft: "outline",
  "in-review": "secondary",
  scheduled: "secondary",
  published: "default",
};

const statusLabels: Record<ContentStatus, string> = {
  draft: "🟡 Bozza",
  "in-review": "🟡 In Revisione",
  scheduled: "🟢 Programmato",
  published: "✅ Pubblicato",
};

const platformColors: Record<PostType, string> = {
  instagram: "text-pink-500",
  facebook: "text-blue-600",
  tiktok: "text-black dark:text-white",
  linkedin: "text-blue-700",
  twitter: "text-sky-500",
};

export function ContentList({ entries, onEdit, onDelete }: ContentListProps) {
  const sortedEntries = [...entries].sort((a, b) => a.date.getTime() - b.date.getTime());

  if (entries.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p>Nessun contenuto programmato.</p>
        <p className="text-sm mt-1">Clicca "Aggiungi Contenuto" per iniziare.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {sortedEntries.map((entry) => (
        <Card key={entry.id} className="p-3 sm:p-4">
          <div className="flex gap-3 sm:gap-4">
            {entry.coverImage && (
              <div className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-lg overflow-hidden border">
                <img
                  src={entry.coverImage}
                  alt={entry.client}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 sm:gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <div className={platformColors[entry.postType]}>
                      {getPlatformIcon(entry.postType)}
                    </div>
                    <h4 className="font-semibold text-sm sm:text-base">{entry.client}</h4>
                    {entry.week && (
                      <span className="text-xs text-muted-foreground hidden sm:inline">• {entry.week}</span>
                    )}
                    {entry.postName && (
                      <span className="text-xs text-muted-foreground hidden sm:inline">• {entry.postName}</span>
                    )}
                  </div>

                  {entry.dish && (
                    <div className="text-xs sm:text-sm mb-2">
                      <span className="font-medium text-muted-foreground">🍽️ {entry.dish}</span>
                    </div>
                  )}

                  <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap text-xs sm:text-sm mb-2">
                    <Badge variant={statusVariants[entry.status]} className="text-xs">
                      {statusLabels[entry.status]}
                    </Badge>
                    <span className="text-muted-foreground hidden sm:inline">•</span>
                    <span className="text-muted-foreground hidden sm:inline">{platformLabels[entry.postType]}</span>
                    <span className="text-muted-foreground hidden sm:inline">•</span>
                    <span className="text-muted-foreground text-xs">{formatLabels[entry.format]}</span>
                    <span className="text-muted-foreground hidden sm:inline">•</span>
                    <span className="text-muted-foreground text-xs">{format(entry.date, "dd MMM yyyy")}</span>
                  </div>

                  <div className="flex items-center gap-2 mb-2 sm:mb-3">
                    <Badge variant="outline" className="text-xs">
                      {objectiveLabels[entry.objective]}
                    </Badge>
                  </div>

                  {entry.caption && (
                    <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 mb-2">
                      {entry.caption}
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(entry)}
                    className="h-7 w-7 sm:h-8 sm:w-8"
                  >
                    <Pencil className="h-3 w-3 sm:h-4 sm:w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDelete(entry.id)}
                    className="h-7 w-7 sm:h-8 sm:w-8 text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}