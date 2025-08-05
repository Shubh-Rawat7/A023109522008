export interface ShortUrl {
  id: string;
  originalUrl: string;
  shortenedUrl: string;
  clicks: number;
  createdAt: Date;
}
