import { useState, useEffect, useRef } from "react";
import { Plus, Filter, Edit2, Share2, Upload, Download } from "lucide-react";
import { Button } from "./components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { ContentDialog, ContentEntry, PostType, ContentStatus, FormatType, ObjectiveType } from "./components/content-dialog";
import { CalendarView } from "./components/calendar-view";
import { ContentList } from "./components/content-list";
import { ShareExport } from "./components/share-export";
import { InstallBanner } from "./components/install-banner";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./components/ui/dialog";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { Textarea } from "./components/ui/textarea";

// Dati di default
const defaultEntries: ContentEntry[] = false ? [
  // Ottobre-Novembre 2025 - Piano Editoriale Trattoria Ornella
  {
    id: "1",
    client: "Trattoria Ornella",
    week: "Sett. 1 Nov",
    postName: "Post 1",
    postType: "instagram",
    format: "reel",
    dish: "Atmosfera locale",
    objective: "awareness",
    caption: "🍷 Napoli è calore, convivialità, famiglia. Da Ornella ti senti a casa, tra tradizione e sapori autentici.\n\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!\n#TrattoriaDaOrnella #NapoliDaMangiare #TradizioneNapoletana #PizzaENonSolo",
    status: "scheduled",
    date: new Date(2025, 10, 3, 18, 0), // 3 novembre 2025 ore 18:00
    coverImage: "https://images.unsplash.com/photo-1718396737066-71d9d0439d59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZWFwb2xpdGFuJTIwcmVzdGF1cmFudCUyMGF0m0zcGhlcmUlMjB3YXJtfGVufDF8fHx8MTc3NDQ3ODIwMHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "2",
    client: "Trattoria Ornella",
    week: "Sett. 1 Nov",
    postName: "Post 2",
    postType: "instagram",
    format: "carosello",
    dish: "Carosello fotografico - Best Moments",
    objective: "emozione",
    caption: "🍷 A Napoli ogni giornata è speciale, ma da Ornella diventa indimenticabile. 🥂 Sorrisi, piatti che uniscono e brindisi che sanno di famiglia. 🍝 È questa la vera esperienza napoletana: mangiare bene, sentirsi a casa, vivere insieme la tradizione.\n\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!\n#NapoliExperience #TrattoriaDaOrnella #TradizioneNapoletana #BestMoments",
    status: "scheduled",
    date: new Date(2025, 10, 1, 15, 0), // 1 novembre 2025 ore 15:00
    coverImage: "https://images.unsplash.com/photo-1563094890-4810af8847eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwcmVzdGF1cmFudCUyMGNhcm9zZWxsbyUyMG1vbWVudHN8ZW58MXx8fHwxNzc0NDc4MjAwfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "3",
    client: "Trattoria Ornella",
    week: "Sett. 5 Ott",
    postName: "Post 3",
    postType: "instagram",
    format: "reel",
    dish: "Recensioni Live dei Turisti",
    objective: "credibilita",
    caption: "🇮🇹 A Napoli impari la lingua del cuore: quella del buon cibo! 🍕 Pizza 🍝 Piatti della tradizione 🍷 Atmosfera di casa\n\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!\n#RecensioniLive #TrattoriaDaOrnella #NapoliFood",
    status: "published",
    date: new Date(2025, 9, 29, 12, 0), // 29 ottobre 2025 ore 12:00
    coverImage: "https://images.unsplash.com/photo-1664286244966-7a302db6233c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHRvdXJpc3RzJTIwZWF0aW5nJTIwaXRhbGlhbiUyMGZvb2R8ZW58MXx8fHwxNzc0NDc4MjAxfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "4",
    client: "Trattoria Ornella",
    week: "Sett. 4 Ott",
    postName: "Post 4",
    postType: "instagram",
    format: "statico",
    dish: "Spaghetti allo Scoglio",
    objective: "prodotto",
    caption: "🍝 Gli spaghetti allo scoglio sono un viaggio nel cuore di Napoli: mare fresco, profumo di Mediterraneo e tutto l'amore della nostra cucina.\n\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!\n\n#SpaghettiAlloScoglio #TradizioneNapoletana #TrattoriaDaOrnella #NapoliFood",
    status: "published",
    date: new Date(2025, 9, 24, 12, 0), // 24 ottobre 2025 ore 12:00
    coverImage: "https://images.unsplash.com/photo-1768204038645-b50312187392?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFmb29kJTIwcGFzdGElMjBzcGFnaGV0dGklMjBpdGFsaWFufGVufDF8fHx8MTc3NDQ3ODIwOXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "5",
    client: "Trattoria Ornella",
    week: "Sett. 4 Ott",
    postName: "Post 5",
    postType: "instagram",
    format: "reel",
    dish: "La nostra pizza: lievitazione e tradizione",
    objective: "prodotto",
    caption: "🔥 La vera pizza napoletana ha un segreto: tempo e passione. 72 ore di lievitazione, farina Petra macinata a pietra e ingredienti freschi di qualità. 🍕 Da Ornella la pizza non è solo un piatto, è tradizione vera.\n\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!",
    status: "published",
    date: new Date(2025, 9, 22, 12, 0), // 22 ottobre 2025 ore 12:00
    coverImage: "https://images.unsplash.com/photo-1765652584214-ab9167622c8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZWFwb2xpdGFuJTIwcGl6emElMjBkb3VnaCUyMHByZXBhcmF0aW9ufGVufDF8fHx8MTc3NDQ3ODIwMnww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "6",
    client: "Trattoria Ornella",
    week: "Sett. 3 Ott",
    postName: "Post 6",
    postType: "instagram",
    format: "reel",
    dish: "La Domenica da Ornella",
    objective: "informativo",
    caption: "🍝 A Napoli la domenica non si discute: si sta a tavola ❤️ Antipasto, primo, secondo e dolce… tutto come vuole la tradizione.\n\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!\n#DomenicaNapoletana #TrattoriaDaOrnella #TradizionePartenopea #NapoliFood",
    status: "published",
    date: new Date(2025, 9, 19, 12, 0), // 19 ottobre 2025 ore 12:00
    coverImage: "https://images.unsplash.com/photo-1771161409360-e07e34e20c1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwc3VuZGF5JTIwZmFtaWx5JTIwbHVuY2glMjB0YWJsZXxlbnwxfHx8fDE3NzQ0NzgyMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "7",
    client: "Trattoria Ornella",
    week: "Sett. 3 Ott",
    postName: "Post 7",
    postType: "instagram",
    format: "reel",
    dish: "Pizza con le Polpette",
    objective: "prodotto",
    caption: "Chi l'ha detto che le polpette stanno solo nel piatto di pasta? Da Ornella le trovi anche sulla pizza, e credici… è amore al primo morso ❤️\n\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!\n#PizzaConLePolpette #PizzaNapoletana #TrattoriaDaOrnella #TradizioneNapoletana",
    status: "published",
    date: new Date(2025, 9, 17, 18, 0), // 17 ottobre 2025 ore 18:00
    coverImage: "https://images.unsplash.com/photo-1605346210866-21ae863894bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHdpdGglMjBtZWF0YmFsbHMlMjBuZWFwb2xpdGFufGVufDF8fHx8MTc3NDQ3ODIwMnww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "8",
    client: "Trattoria Ornella",
    week: "Sett. 2 Ott",
    postName: "Post 8",
    postType: "instagram",
    format: "statico",
    dish: "La Genovese",
    objective: "awareness",
    caption: "🍲 La Genovese non è solo un piatto: è tempo, pazienza e passione. Ore di lenta cottura per un sugo ricco, profumato e indimenticabile. 🍝 Da Ornella la trovi proprio come vuole la tradizione.\n\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!",
    status: "published",
    date: new Date(2025, 9, 10, 12, 0), // 10 ottobre 2025 ore 12:00
    coverImage: "https://images.unsplash.com/photo-1612966874574-e0a92ad2bc43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW5vdmVzZSUyMHBhc3RhJTIwdHJhZGl0aW9uYWwlMjBpdGFsaWFuJTIwZGlzaHxlbnwxfHx8fDE3NzQ0NzgyMDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "9",
    client: "Trattoria Ornella",
    week: "Sett. 2 Ott",
    postName: "Post 9",
    postType: "instagram",
    format: "reel",
    dish: "Dove siamo",
    objective: "awareness",
    caption: "📍 Ci trovi nel cuore di Napoli, a due passi dal centro storico\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!",
    status: "published",
    date: new Date(2025, 9, 8, 18, 0), // 8 ottobre 2025 ore 18:00
    coverImage: "https://images.unsplash.com/photo-1761138414077-ed7afd7677f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXBsZXMlMjByZXN0YXVyYW50JTIwZXh0ZXJpb3IlMjBzdHJlZXR8ZW58MXx8fHwxNzc0NDc4MjA0fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  // NOVEMBRE 2025 - Nuovi Post
  {
    id: "10",
    client: "Trattoria Ornella",
    week: "Sett. 2 Nov",
    postName: "Post 10",
    postType: "instagram",
    format: "statico",
    dish: "Foto del forno con la pizza che cuoce",
    objective: "prodotto",
    caption: "🔥 Il cuore della nostra cucina è qui. Impasto a lunga lievitazione e ingredienti scelti con amore. 🍕 Così nasce la vera pizza napoletana.\n\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!",
    status: "scheduled",
    date: new Date(2025, 10, 8, 15, 0), // 8 novembre 2025 ore 15:00
    coverImage: "https://images.unsplash.com/photo-1770670644176-100813bce5a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZWFwb2xpdGFuJTIwcGl6emElMjBvdmVuJTIwZmlyZSUyMGJha2luZ3xlbnwxfHx8fDE3NzQ0Nzk1NTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "11",
    client: "Trattoria Ornella",
    week: "Sett. 2 Nov",
    postName: "Post 11",
    postType: "instagram",
    format: "reel",
    dish: "Scialatiello alla Ornella",
    objective: "prodotto",
    caption: "Il piatto simbolo di Ornella: Scialatiello con pesce spada, rucola, pistacchio e pomodoro giallo. Tradizione e creatività che raccontano Napoli in un solo boccone.\n\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!",
    status: "scheduled",
    date: new Date(2025, 10, 11, 12, 0), // 11 novembre 2025 ore 12:00
    coverImage: "https://images.unsplash.com/photo-1763841018058-1e4383f9bcc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwc2VhZm9vZCUyMHBhc3RhJTIwZnJlc2h8ZW58MXx8fHwxNzc0NDc5NTU4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "12",
    client: "Trattoria Ornella",
    week: "Sett. 3 Nov",
    postName: "Post 12",
    postType: "instagram",
    format: "statico",
    dish: "Carosello fotografico: preparazione pizza",
    objective: "processo",
    caption: "🍕 Dalla farina al forno: ogni pizza è un'opera d'arte. Guarda come nasce la vera pizza napoletana, passo dopo passo.\n\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!",
    status: "scheduled",
    date: new Date(2025, 10, 13, 18, 0), // 13 novembre 2025 ore 18:00
    coverImage: "https://images.unsplash.com/photo-1632557928398-bfb43001167e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMGRvdWdoJTIwcHJlcGFyYXRpb24lMjBoYW5kc3xlbnwxfHx8fDE3NzQ0Nzk1NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "13",
    client: "Trattoria Ornella",
    week: "Sett. 3 Nov",
    postName: "Post 13",
    postType: "instagram",
    format: "statico",
    dish: "Il Tiramisù di Ornella 🍰",
    objective: "prodotto",
    caption: "☕ Dolce, cremoso e irresistibile. 🍰 Il tiramisù da Ornella è il miglior finale di ogni pasto.\n\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!",
    status: "scheduled",
    date: new Date(2025, 10, 19, 12, 0), // 19 novembre 2025 ore 12:00
    coverImage: "https://images.unsplash.com/photo-1732869931523-8fd0437da0f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aXJhbWlzdSUyMGRlc3NlcnQlMjBpdGFsaWFufGVufDF8fHx8MTc3NDM5Mzg2M3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "14",
    client: "Trattoria Ornella",
    week: "Sett. 4 Nov",
    postName: "Post 14",
    postType: "instagram",
    format: "reel",
    dish: "Pasta e Patate con Ornella",
    objective: "engagement",
    caption: "POV: quando pensi di chiudere… ma arriva l'ultimo cliente affamato 😂🍕 Da Ornella non si dice mai di no — pure alle 16:00 😅 ✨ Tradizione, pazienza e tanto cuore napoletano ❤️\n#povnapoli #trattoriadaornella #pizzanapoletana #napolifood #ironiaitaliana #cucinaitaliana #napolivibes",
    status: "scheduled",
    date: new Date(2025, 10, 21, 18, 0), // 21 novembre 2025 ore 18:00
    coverImage: "https://images.unsplash.com/photo-1766984438847-c7f845952c57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMHBhdGF0ZSUyMG5lYXBvbGl0YW4lMjB0cmFkaXRpb25hbHxlbnwxfHx8fDE3NzQ0Nzk1NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "15",
    client: "Trattoria Ornella",
    week: "Sett. 4 Nov",
    postName: "Post 15",
    postType: "instagram",
    format: "reel",
    dish: "Linguine alla Luciana – Solo musica 🦑",
    objective: "emozione",
    caption: "Un attimo di silenzio… ci pensa il mare a parlare. 🌊🍝\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!",
    status: "scheduled",
    date: new Date(2025, 10, 26, 15, 0), // 26 novembre 2025 ore 15:00
    coverImage: "https://images.unsplash.com/photo-1539850922702-a4e5fd86e297?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW5ndWluZSUyMHNlYWZvb2QlMjBvY3RvcHVzJTIwaXRhbGlhbnxlbnwxfHx8fDE3NzQ0Nzk1NTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "16",
    client: "Trattoria Ornella",
    week: "Sett. 4 Nov",
    postName: "Post 16",
    postType: "instagram",
    format: "statico",
    dish: "Cheers da Ornella",
    objective: "awareness",
    caption: "🍻 A pranzo o a cena, ogni giorno è buono per brindare da Ornella! Siamo sempre aperti, tranne la domenica sera — che ci riposiamo un po' anche noi ❤️\n11:30/16:00 - 18:00/23:00\n\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!\n#NapoliFood #CheersNapoli #TradizioneNapoletana #EsperienzaDaOrnella #VitaDaTrattoria",
    status: "scheduled",
    date: new Date(2025, 10, 27, 21, 0), // 27 novembre 2025 ore 21:00
    coverImage: "https://images.unsplash.com/photo-1764874299343-e55d7af327cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwcmVzdGF1cmFudCUyMGNoZWVycyUyMHdpbmUlMjBnbGFzc2VzfGVufDF8fHx8MTc3NDQ3OTU1M3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "17",
    client: "Trattoria Ornella",
    week: "Sett. 5 Nov",
    postName: "Post 17",
    postType: "instagram",
    format: "reel",
    dish: "Linguine alla Luciana – Preparazione 🦑",
    objective: "prodotto",
    caption: "🦑 Linguine alla Luciana: profumo di mare, cuore di Napoli. Un piatto che sa di casa, sole e tradizione. ☀���\n\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!",
    status: "scheduled",
    date: new Date(2025, 10, 28, 12, 0), // 28 novembre 2025 ore 12:00
    coverImage: "https://images.unsplash.com/photo-1747228469026-7298b12d9963?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raW5nJTIwbGluZ3VpbmUlMjBzZWFmb29kJTIwcHJlcGFyYXRpb258ZW58MXx8fHwxNzc0NDc5NTU0fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "18",
    client: "Trattoria Ornella",
    week: "Sett. 1 Dic",
    postName: "Post 18",
    postType: "instagram",
    format: "statico",
    dish: "Recensioni clienti",
    objective: "credibilita",
    caption: "Recensioni vere, scritte col cuore ❤️ C'è chi viene da fuori Napoli, chi torna ogni settimana. Chi dice \"la pizza è top\", chi \"mi sento in famiglia\". E noi? Semplicemente, vi diciamo grazie. 🙏\n\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!\n#EsperienzaDaOrnella #TrattoriaDaOrnella #NapoliFood #TradizioneNapoletana",
    status: "scheduled",
    date: new Date(2025, 11, 1, 12, 0), // 1 dicembre 2025 ore 12:00
    coverImage: "https://images.unsplash.com/photo-1662228665279-1d8e8f7484ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHJldmlld3MlMjByZXN0YXVyYW50JTIwdGVzdGltb25pYWxzfGVufDF8fHx8MTc3NDQ3OTU1NHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  // DICEMBRE 2025 - Nuovi Post
  {
    id: "19",
    client: "Trattoria Ornella",
    week: "Sett. 1 Dic",
    postName: "Post 19",
    postType: "instagram",
    format: "reel",
    dish: "Mozzarella in carrozza",
    objective: "prodotto",
    caption: "🧀 Altro che carrozza… questa ti porta dritta in paradiso! Pane cafone, fior di latte e quel profumo che sa di casa 🍞🔥 Semplice, filante e irresistibile: la mozzarella in carrozza \"comme se faceva 'na vota\". ✨ La tradizione napoletana che ti fa sentire a casa. Audio: la rumba degli scugnizzi.\n\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!",
    status: "scheduled",
    date: new Date(2025, 11, 3, 15, 0), // 3 dicembre 2025 ore 15:00
    coverImage: "https://images.unsplash.com/photo-1689915972091-debe902f72fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3p6YXJlbGxhJTIwY2Fycm96emElMjBmcmllZCUyMGl0YWxpYW58ZW58MXx8fHwxNzc0NDgwMTY2fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "20",
    client: "Trattoria Ornella",
    week: "Sett. 1 Dic",
    postName: "Post 20",
    postType: "instagram",
    format: "reel",
    dish: "Parmigiana di Melanzane",
    objective: "prodotto",
    caption: "Chiudi gli occhi, senti il profumo della parmigiana di melanzane🍅🌿 Strati di melanzane, sugo e provola che si sciolgono al primo morso. Profuma di casa e di tradizione vera napoletana. ''Che addore''. Devi solo provarla!😋\n\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!",
    status: "scheduled",
    date: new Date(2025, 11, 5, 18, 0), // 5 dicembre 2025 ore 18:00
    coverImage: "https://images.unsplash.com/photo-1649088309259-6eba50c151b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZ2dwbGFudCUyMHBhcm1lc2FuJTIwbWVsYW56YW5lJTIwZGlzaHxlbnwxfHx8fDE3NzQ0ODAxODh8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "21",
    client: "Trattoria Ornella",
    week: "Sett. 2 Dic",
    postName: "Post 21",
    postType: "instagram",
    format: "reel",
    dish: "Polpette",
    objective: "emozione",
    caption: "Non è domenica senza le polpette di Ornella.\nSemplici, croccanti e piene d'amore. 😋 Un piatto che profuma di famiglia, di mani buone, di tradizione vera. C'addor chest è 'e purpett… le dovete solo provare!\n\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!",
    status: "scheduled",
    date: new Date(2025, 11, 8, 12, 0), // 8 dicembre 2025 ore 12:00
    coverImage: "https://images.unsplash.com/photo-1629701060879-5e8c4e0cf6e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwbWVhdGJhbGxzJTIwcG9scGV0dGUlMjB0cmFkaXRpb25hbHxlbnwxfHx8fDE3NzQ0ODAxNjd8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "22",
    client: "Trattoria Ornella",
    week: "Sett. 2 Dic",
    postName: "Post 22",
    postType: "instagram",
    format: "reel",
    dish: "Keto - ma stai facendo la dieta?",
    objective: "engagement",
    caption: "\"Ma stai facendo la dieta?\" \"Sì, faccio la keto.\" \"E ke ti mangi?\" \"A pizza 'Ariccia.\" Anche Ornella facciamo la #dietaketogenica",
    status: "scheduled",
    date: new Date(2025, 11, 10, 18, 0), // 10 dicembre 2025 ore 18:00
    coverImage: "https://images.unsplash.com/photo-1689915972091-debe902f72fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZWFwb2xpdGFuJTIwcGl6emElMjBhcmljY2lhfGVufDF8fHx8MTc3NDQ4MDE2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "23",
    client: "Trattoria Ornella",
    week: "Sett. 2 Dic",
    postName: "Post 23",
    postType: "instagram",
    format: "reel",
    dish: "Agnolotti ripieni",
    objective: "prodotto",
    caption: "Un morso e cambia tutto. Gli agnolotti ripieni di Ornella sono così: semplici, ripieni, fatti col cuore. Agnolotti ripieni d'amore, che ti fanno sentire a casa. Veniteli a provare!",
    status: "scheduled",
    date: new Date(2025, 11, 12, 14, 0), // 12 dicembre 2025 ore 14:00
    coverImage: "https://images.unsplash.com/photo-1551631759-96b8377f491c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ25vbG90dGklMjBwYXN0YSUyMHN0dWZmZWQlMjBpdGFsaWFufGVufDF8fHx8MTc3NDQ4MDE2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "24",
    client: "Trattoria Ornella",
    week: "Sett. 3 Dic",
    postName: "Post 24",
    postType: "instagram",
    format: "reel",
    dish: "POV: Tocco finale pizzaiolo",
    objective: "engagement",
    caption: "POV: Quando manca il tocco finale del pizzaiolo. ✋ OOOh aro vaj, aspett.",
    status: "scheduled",
    date: new Date(2025, 11, 17, 12, 0), // 17 dicembre 2025 ore 12:00
    coverImage: "https://images.unsplash.com/photo-1738717201744-9faf699eea3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMGNoZWYlMjBoYW5kcyUyMG1ha2luZyUyMGRvdWdofGVufDF8fHx8MTc3NDQ4MDE2OHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "25",
    client: "Trattoria Ornella",
    week: "Sett. 3 Dic",
    postName: "Post 25",
    postType: "instagram",
    format: "reel",
    dish: "FRITTURA ITALIA",
    objective: "prodotto",
    caption: "Frittura Italia: croccante, fresca, irresistibile. Un trionfo di sapori che sa di casa. Da Ornella, la frittura parla la lingua della tradizione. 🇮🇹✨\n\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!",
    status: "scheduled",
    date: new Date(2025, 11, 19, 18, 0), // 19 dicembre 2025 ore 18:00
    coverImage: "https://images.unsplash.com/photo-1705337318213-3bc0e03d0882?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllZCUyMHNlYWZvb2QlMjBtaXglMjBjcmlzcHl8ZW58MXx8fHwxNzc0NDgwMTgzfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "26",
    client: "Trattoria Ornella",
    week: "Sett. 4 Dic",
    postName: "Post 26",
    postType: "instagram",
    format: "reel",
    dish: "PIZZA CHALLENGE",
    objective: "engagement",
    caption: "In vista delle feste, abbiamo deciso di mettere alla prova proprio TUTTI! 🎅 Non solo i pizzaioli, ma anche i nostri cuochi e tutto lo staff si sono messi in gioco nella Pizza Challenge Natalizia. chi impala meglio la pizza? Scrivetecelo nei commenti! (sondaggio con i nomi)\n\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!",
    status: "scheduled",
    date: new Date(2025, 11, 23, 21, 0), // 23 dicembre 2025 ore 21:00
    coverImage: "https://images.unsplash.com/photo-1641505396703-ce0a2dcc320d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMGNoYWxsZW5nZSUyMGNvbXBldGl0aW9uJTIwY2hlZnxlbnwxfHx8fDE3NzQ0ODAxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "27",
    client: "Trattoria Ornella",
    week: "Sett. 4 Dic",
    postName: "Post 27",
    postType: "instagram",
    format: "reel",
    dish: "Buon Natale",
    objective: "awareness",
    caption: "Dicono che a Natale bisogna essere sobri ed eleganti... ma Natale per noi significa fare festa 🥳. Grazie per tutte le risate e i brindisi. Auguriamo a tutti voi un Natale pieno di allegria e voglia di esagerare solo in felicità. Buon Natale! Ci vediamo presto! 😜\n\n📍 Via Guantai Nuovi 26/28, Napoli\n📞 081 18639410\n🍽️ Aperti a pranzo e a cena!",
    status: "scheduled",
    date: new Date(2025, 11, 25, 12, 0), // 25 dicembre 2025 ore 12:00
    coverImage: "https://images.unsplash.com/photo-1679232572006-a80746b3c779?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHJpc3RtYXMlMjBpdGFsaWFuJTIwcmVzdGF1cmFudCUyMGNlbGVicmF0aW9ufGVufDF8fHx8MTc3NDQ4MDE2OXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "28",
    client: "Trattoria Ornella",
    week: "Sett. 5 Dic",
    postName: "Post 28",
    postType: "instagram",
    format: "reel",
    dish: "Capodanno",
    objective: "awareness",
    caption: "Un altro anno insieme, tra piatti fumanti, tavolate lunghe e quella confusione bella che sa di casa Grazie a chi ci ha scelto, a chi torna, a chi dice sempre 'ci vediamo domani''. Vi auguriamo un Capodanno fatto di cose semplici, persone vere e momenti che restano. Buon 2026, Trattoria e Pizzeria da Ornella",
    status: "scheduled",
    date: new Date(2025, 11, 31, 12, 0), // 31 dicembre 2025 ore 12:00
    coverImage: "https://images.unsplash.com/photo-1626128021426-ec3c94f61626?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXclMjB5ZWFyJTIwY2VsZWJyYXRpb24lMjBpdGFsaWFuJTIwcmVzdGF1cmFudHxlbnwxfHx8fDE3NzQ0ODAxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
] : [];

export default function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const importInputRef = useRef<HTMLInputElement>(null);
  
  // Inizializzazione lazy state con localStorage
  const [headerTitle, setHeaderTitle] = useState(() => {
    try {
      const saved = localStorage.getItem('calendar-title');
      return saved || "Calendario Editoriale";
    } catch {
      return "Calendario Editoriale";
    }
  });
  
  const [headerDescription, setHeaderDescription] = useState(() => {
    try {
      const saved = localStorage.getItem('calendar-description');
      return saved || "Gestisci i contenuti social dei tuoi clienti";
    } catch {
      return "Gestisci i contenuti social dei tuoi clienti";
    }
  });
  
  const [editHeaderOpen, setEditHeaderOpen] = useState(false);
  const [tempTitle, setTempTitle] = useState(headerTitle);
  const [tempDescription, setTempDescription] = useState(headerDescription);
  
  const [entries, setEntries] = useState<ContentEntry[]>(() => {
    try {
      const savedEntries = localStorage.getItem('calendar-entries');
      if (savedEntries) {
        const parsed = JSON.parse(savedEntries);
        return parsed.map((entry: any) => ({
          ...entry,
          date: new Date(entry.date),
        }));
      }
    } catch (e) {
      console.error('Errore nel caricamento dei dati:', e);
    }
    return defaultEntries;
  });
  
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<ContentEntry | undefined>();
  const [platformFilter, setPlatformFilter] = useState<PostType | "all">("all");
  const [statusFilter, setStatusFilter] = useState<ContentStatus | "all">("all");
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  
  const [logoUrl, setLogoUrl] = useState<string | null>(() => {
    try {
      const saved = localStorage.getItem('calendar-logo');
      return saved || null;
    } catch {
      return null;
    }
  });

  // Salva automaticamente entries in localStorage
  useEffect(() => {
    try {
      localStorage.setItem('calendar-entries', JSON.stringify(entries));
    } catch (e) {
      console.error('Errore nel salvataggio dei dati:', e);
    }
  }, [entries]);

  // Salva automaticamente il titolo
  useEffect(() => {
    try {
      localStorage.setItem('calendar-title', headerTitle);
    } catch (e) {
      console.error('Errore nel salvataggio del titolo:', e);
    }
  }, [headerTitle]);

  // Salva automaticamente la descrizione
  useEffect(() => {
    try {
      localStorage.setItem('calendar-description', headerDescription);
    } catch (e) {
      console.error('Errore nel salvataggio della descrizione:', e);
    }
  }, [headerDescription]);

  // Salva automaticamente il logo
  useEffect(() => {
    try {
      if (logoUrl) localStorage.setItem('calendar-logo', logoUrl);
      else localStorage.removeItem('calendar-logo');
    } catch (e) {
      console.error('Errore nel salvataggio del logo:', e);
    }
  }, [logoUrl]);

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const isPostType = (value: unknown): value is PostType =>
    value === "instagram" || value === "facebook" || value === "tiktok" || value === "linkedin" || value === "twitter";

  const isFormatType = (value: unknown): value is FormatType =>
    value === "reel" || value === "carosello" || value === "statico" || value === "storia" || value === "video";

  const isObjectiveType = (value: unknown): value is ObjectiveType =>
    value === "awareness" ||
    value === "emozione" ||
    value === "credibilita" ||
    value === "prodotto" ||
    value === "informativo" ||
    value === "processo" ||
    value === "engagement" ||
    value === "conversione" ||
    value === "traffico" ||
    value === "community";

  const isContentStatus = (value: unknown): value is ContentStatus =>
    value === "draft" || value === "in-review" || value === "scheduled" || value === "published";

  const handleExportData = () => {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      title: headerTitle,
      description: headerDescription,
      logoUrl,
      entries: entries.map((entry) => ({
        ...entry,
        date: entry.date.toISOString(),
      })),
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `calendario-editoriale-${new Date().toISOString().slice(0, 10)}.json`;
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleImportDataFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const text = await file.text();

    let parsed: any;
    try {
      parsed = JSON.parse(text);
    } catch {
      window.alert("File non valido: JSON non parsabile.");
      return;
    }

    const importedTitle = typeof parsed?.title === "string" ? parsed.title : "Calendario Editoriale";
    const importedDescription =
      typeof parsed?.description === "string" ? parsed.description : "Gestisci i contenuti social dei tuoi clienti";
    const importedLogoUrl = typeof parsed?.logoUrl === "string" ? parsed.logoUrl : null;

    const rawEntries = Array.isArray(parsed?.entries) ? parsed.entries : [];
    const importedEntries: ContentEntry[] = rawEntries.map((raw: any, index: number) => {
      const date = new Date(raw?.date);
      const safeDate = Number.isNaN(date.getTime()) ? new Date() : date;

      const postType: PostType = isPostType(raw?.postType) ? raw.postType : "instagram";
      const format: FormatType = isFormatType(raw?.format) ? raw.format : "statico";
      const objective: ObjectiveType = isObjectiveType(raw?.objective) ? raw.objective : "awareness";
      const status: ContentStatus = isContentStatus(raw?.status) ? raw.status : "draft";

      return {
        id: typeof raw?.id === "string" ? raw.id : `${Date.now()}-${index}`,
        client: typeof raw?.client === "string" ? raw.client : "",
        week: typeof raw?.week === "string" ? raw.week : "",
        postName: typeof raw?.postName === "string" ? raw.postName : "",
        postType,
        format,
        dish: typeof raw?.dish === "string" ? raw.dish : "",
        objective,
        caption: typeof raw?.caption === "string" ? raw.caption : "",
        status,
        date: safeDate,
        coverImage: typeof raw?.coverImage === "string" ? raw.coverImage : "",
        clientComments: typeof raw?.clientComments === "string" ? raw.clientComments : "",
      };
    });

    setHeaderTitle(importedTitle);
    setHeaderDescription(importedDescription);
    setLogoUrl(importedLogoUrl);
    setEntries(importedEntries);
  };

  const handleSave = (entry: Omit<ContentEntry, "id">) => {
    if (editingEntry) {
      setEntries(entries.map((e) => (e.id === editingEntry.id ? { ...entry, id: e.id } : e)));
      setEditingEntry(undefined);
    } else {
      const newEntry: ContentEntry = {
        ...entry,
        id: Date.now().toString(),
      };
      setEntries([...entries, newEntry]);
    }
  };

  const handleEdit = (entry: ContentEntry) => {
    setEditingEntry(entry);
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setEntries(entries.filter((e) => e.id !== id));
  };

  const handleDialogClose = (open: boolean) => {
    setDialogOpen(open);
    if (!open) {
      setEditingEntry(undefined);
    }
  };

  const handleEntryMove = (entryId: string, newDate: Date) => {
    setEntries(entries.map((entry) => 
      entry.id === entryId ? { ...entry, date: newDate } : entry
    ));
  };

  const filteredEntries = entries.filter((entry) => {
    if (platformFilter !== "all" && entry.postType !== platformFilter) return false;
    if (statusFilter !== "all" && entry.status !== statusFilter) return false;
    return true;
  });

  const handleHeaderEdit = () => {
    setEditHeaderOpen(true);
  };

  const handleHeaderSave = () => {
    setHeaderTitle(tempTitle);
    setHeaderDescription(tempDescription);
    setEditHeaderOpen(false);
  };

  const handleHeaderCancel = () => {
    setEditHeaderOpen(false);
    setTempTitle(headerTitle);
    setTempDescription(headerDescription);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="min-h-screen bg-background">
        <div className="border-b">
          <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
              <div className="w-full sm:w-auto flex items-start gap-3">
                {/* Logo Circle */}
                <label htmlFor="logo-upload" className="cursor-pointer flex-shrink-0">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-dashed border-muted-foreground hover:border-primary transition-colors flex items-center justify-center overflow-hidden bg-muted">
                    {logoUrl ? (
                      <img src={logoUrl} alt="Logo" className="w-full h-full object-cover" />
                    ) : (
                      <Upload className="h-6 w-6 sm:h-8 sm:w-8 text-muted-foreground" />
                    )}
                  </div>
                  <input
                    id="logo-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleLogoUpload}
                  />
                </label>
                
                <div className="flex-1">
                  <h1 className="text-2xl sm:text-3xl font-bold">{headerTitle}</h1>
                  <p className="text-muted-foreground mt-1 text-sm sm:text-base">{headerDescription}</p>
                  <div className="flex gap-2 mt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleHeaderEdit}
                    >
                      <Edit2 className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                      <span className="hidden sm:inline">Modifica</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShareDialogOpen(true)}
                    >
                      <Share2 className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                      <span className="hidden sm:inline">Condividi</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => importInputRef.current?.click()}
                    >
                      <Upload className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                      <span className="hidden sm:inline">Importa</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleExportData}
                    >
                      <Download className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                      <span className="hidden sm:inline">Esporta</span>
                    </Button>
                    <input
                      ref={importInputRef}
                      type="file"
                      accept="application/json,.json"
                      className="hidden"
                      onChange={handleImportDataFile}
                    />
                  </div>
                </div>
              </div>
              <Button onClick={() => setDialogOpen(true)} className="w-full sm:w-auto">
                <Plus className="mr-2 h-4 w-4" />
                Aggiungi Contenuto
              </Button>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4 sm:mb-6">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Filtri:</span>
            </div>
            <Select value={platformFilter} onValueChange={(value) => setPlatformFilter(value as PostType | "all")}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Piattaforma" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tutte le piattaforme</SelectItem>
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="facebook">Facebook</SelectItem>
                <SelectItem value="tiktok">TikTok</SelectItem>
                <SelectItem value="linkedin">LinkedIn</SelectItem>
                <SelectItem value="twitter">Twitter/X</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as ContentStatus | "all")}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Stato" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tutti gli stati</SelectItem>
                <SelectItem value="draft">Bozza</SelectItem>
                <SelectItem value="in-review">In Revisione</SelectItem>
                <SelectItem value="scheduled">Programmato</SelectItem>
                <SelectItem value="published">Pubblicato</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Tabs defaultValue="calendar" className="space-y-4 sm:space-y-6">
            <TabsList className="w-full sm:w-auto">
              <TabsTrigger value="calendar" className="flex-1 sm:flex-none">Vista Calendario</TabsTrigger>
              <TabsTrigger value="list" className="flex-1 sm:flex-none">Vista Lista</TabsTrigger>
            </TabsList>

            <TabsContent value="calendar" className="mt-0">
              <CalendarView
                currentDate={currentDate}
                entries={filteredEntries}
                onDateChange={setCurrentDate}
                onEntryClick={handleEdit}
                onEntryMove={handleEntryMove}
              />
            </TabsContent>

            <TabsContent value="list" className="mt-0">
              <ContentList entries={filteredEntries} onEdit={handleEdit} onDelete={handleDelete} />
            </TabsContent>
          </Tabs>
        </div>

        <ContentDialog
          open={dialogOpen}
          onOpenChange={handleDialogClose}
          onSave={handleSave}
          editEntry={editingEntry}
        />

        <Dialog open={editHeaderOpen} onOpenChange={setEditHeaderOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Modifica Titolo e Descrizione</DialogTitle>
              <DialogDescription>
                Inserisci il nuovo titolo e la descrizione per il piano editoriale.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="title">Titolo</Label>
                <Input
                  id="title"
                  value={tempTitle}
                  onChange={(e) => setTempTitle(e.target.value)}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description">Descrizione</Label>
                <Textarea
                  id="description"
                  value={tempDescription}
                  onChange={(e) => setTempDescription(e.target.value)}
                  className="col-span-3"
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={handleHeaderCancel}
              >
                Annulla
              </Button>
              <Button type="button" onClick={handleHeaderSave}>
                Salva
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <ShareExport
          open={shareDialogOpen}
          onOpenChange={setShareDialogOpen}
          entries={entries}
          title={headerTitle}
          description={headerDescription}
        />
        
        <InstallBanner />
      </div>
    </DndProvider>
  );
}
