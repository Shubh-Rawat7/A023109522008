import React, { createContext, useState } from 'react';
import { ShortUrl } from '../types';


interface UrlContextType {
  urls: ShortUrl[];
  addUrl: (url: ShortUrl) => void;
}

export const UrlContext = createContext<UrlContextType>({ urls: [], addUrl: () => {} });

export const UrlProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [urls, setUrls] = useState<ShortUrl[]>([]);

  const addUrl = (url: ShortUrl) => {
    setUrls((prev) => [...prev, url]);
  };

  return (
    <UrlContext.Provider value={{ urls, addUrl }}>
      {children}
    </UrlContext.Provider>
  );
};
