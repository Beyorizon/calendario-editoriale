import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { CalendarIcon, Upload, X } from "lucide-react";
import { format as formatDate } from "date-fns";

export type PostType = "instagram" | "facebook" | "tiktok" | "linkedin" | "twitter";
export type FormatType = "reel" | "carosello" | "statico" | "storia" | "video";
export type ObjectiveType = "awareness" | "emozione" | "credibilita" | "prodotto" | "informativo" | "processo" | "engagement" | "conversione" | "traffico" | "community";
export type ContentStatus = "draft" | "in-review" | "scheduled" | "published";

export interface ContentEntry {
  id: string;
  client: string;
  week?: string;
  postName?: string;
  postType: PostType;
  format: FormatType;
  dish?: string;
  objective: ObjectiveType;
  caption: string;
  status: ContentStatus;
  date: Date;
  coverImage?: string;
  clientComments?: string;
}

interface ContentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (entry: Omit<ContentEntry, "id">) => void;
  editEntry?: ContentEntry;
}

export function ContentDialog({ open, onOpenChange, onSave, editEntry }: ContentDialogProps) {
  const [client, setClient] = useState("");
  const [week, setWeek] = useState("");
  const [postName, setPostName] = useState("");
  const [postType, setPostType] = useState<PostType>("instagram");
  const [format, setFormat] = useState<FormatType>("statico");
  const [dish, setDish] = useState("");
  const [objective, setObjective] = useState<ObjectiveType>("awareness");
  const [caption, setCaption] = useState("");
  const [status, setStatus] = useState<ContentStatus>("draft");
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [coverImage, setCoverImage] = useState<string>("");
  const [clientComments, setClientComments] = useState("");

  useEffect(() => {
    if (editEntry) {
      setClient(editEntry.client);
      setWeek(editEntry.week || "");
      setPostName(editEntry.postName || "");
      setPostType(editEntry.postType);
      setFormat(editEntry.format);
      setDish(editEntry.dish || "");
      setObjective(editEntry.objective);
      setCaption(editEntry.caption);
      setStatus(editEntry.status);
      setDate(editEntry.date);
      setCoverImage(editEntry.coverImage || "");
      setClientComments(editEntry.clientComments || "");
    } else {
      setClient("");
      setWeek("");
      setPostName("");
      setPostType("instagram");
      setFormat("statico");
      setDish("");
      setObjective("awareness");
      setCaption("");
      setStatus("draft");
      setDate(new Date());
      setCoverImage("");
      setClientComments("");
    }
  }, [editEntry, open]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (!client || !caption || !date) return;

    onSave({
      client,
      week,
      postName,
      postType,
      format,
      dish,
      objective,
      caption,
      status,
      date,
      coverImage,
      clientComments,
    });

    // Reset form
    setClient("");
    setWeek("");
    setPostName("");
    setPostType("instagram");
    setFormat("statico");
    setDish("");
    setObjective("awareness");
    setCaption("");
    setStatus("draft");
    setDate(new Date());
    setCoverImage("");
    setClientComments("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editEntry ? "Modifica Contenuto" : "Aggiungi Nuovo Contenuto"}</DialogTitle>
          <DialogDescription>
            {editEntry ? "Modifica i dettagli del contenuto esistente." : "Inserisci i dettagli del nuovo contenuto."}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="client">Cliente</Label>
            <Input
              id="client"
              value={client}
              onChange={(e) => setClient(e.target.value)}
              placeholder="Nome del cliente"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="week">Settimana</Label>
              <Input
                id="week"
                value={week}
                onChange={(e) => setWeek(e.target.value)}
                placeholder="Es: Sett. 1"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="postName">Nome Post</Label>
              <Input
                id="postName"
                value={postName}
                onChange={(e) => setPostName(e.target.value)}
                placeholder="Es: Post 1"
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="dish">Piatto / Concept</Label>
            <Input
              id="dish"
              value={dish}
              onChange={(e) => setDish(e.target.value)}
              placeholder="Es: Spaghetti allo Scoglio"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="postType">Piattaforma</Label>
              <Select value={postType} onValueChange={(value) => setPostType(value as PostType)}>
                <SelectTrigger id="postType">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="instagram">Instagram</SelectItem>
                  <SelectItem value="facebook">Facebook</SelectItem>
                  <SelectItem value="tiktok">TikTok</SelectItem>
                  <SelectItem value="linkedin">LinkedIn</SelectItem>
                  <SelectItem value="twitter">Twitter/X</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="format">Formato</Label>
              <Select value={format} onValueChange={(value) => setFormat(value as FormatType)}>
                <SelectTrigger id="format">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="reel">Reel</SelectItem>
                  <SelectItem value="carosello">Carosello</SelectItem>
                  <SelectItem value="statico">Statico</SelectItem>
                  <SelectItem value="storia">Storia</SelectItem>
                  <SelectItem value="video">Video</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="objective">Obiettivo</Label>
              <Select value={objective} onValueChange={(value) => setObjective(value as ObjectiveType)}>
                <SelectTrigger id="objective">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="awareness">Awareness</SelectItem>
                  <SelectItem value="emozione">Emozione</SelectItem>
                  <SelectItem value="credibilita">Credibilità</SelectItem>
                  <SelectItem value="prodotto">Prodotto</SelectItem>
                  <SelectItem value="informativo">Informativo</SelectItem>
                  <SelectItem value="processo">Processo</SelectItem>
                  <SelectItem value="engagement">Engagement</SelectItem>
                  <SelectItem value="conversione">Conversione</SelectItem>
                  <SelectItem value="traffico">Traffico</SelectItem>
                  <SelectItem value="community">Community</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="status">Stato</Label>
              <Select value={status} onValueChange={(value) => setStatus(value as ContentStatus)}>
                <SelectTrigger id="status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Bozza</SelectItem>
                  <SelectItem value="in-review">In revisione</SelectItem>
                  <SelectItem value="scheduled">Programmato</SelectItem>
                  <SelectItem value="published">Pubblicato</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-2">
            <Label>Data di Pubblicazione</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="justify-start text-left font-normal">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? formatDate(date, "dd/MM/yyyy") : <span>Seleziona data</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
              </PopoverContent>
            </Popover>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="caption">Caption</Label>
            <Textarea
              id="caption"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Scrivi la caption del post..."
              rows={4}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="clientComments">Commenti Cliente</Label>
            <Textarea
              id="clientComments"
              value={clientComments}
              onChange={(e) => setClientComments(e.target.value)}
              placeholder="Note o commenti del cliente..."
              rows={2}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="coverImage">Copertina / Immagine</Label>
            <div className="flex flex-col gap-2">
              {coverImage ? (
                <div className="relative w-full h-48 border rounded-lg overflow-hidden">
                  <img
                    src={coverImage}
                    alt="Copertina"
                    className="w-full h-full object-cover"
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2"
                    onClick={() => setCoverImage("")}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <label htmlFor="coverImage" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Clicca per caricare un'immagine
                    </p>
                  </div>
                  <input
                    id="coverImage"
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageUpload}
                  />
                </label>
              )}
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Annulla
          </Button>
          <Button onClick={handleSave} disabled={!client || !caption || !date}>
            {editEntry ? "Aggiorna" : "Crea"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
