import React, { useContext } from 'react';

import { Card, CardContent, Typography, Button } from '@mui/material';
import { UrlContext } from '../context/UrlContext';

const ShortenedUrl: React.FC = () => {
  const { urls } = useContext(UrlContext);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied!');
  };

  return (
    <>
      {urls.map((url) => (
        <Card key={url.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="body2">Original: {url.originalUrl}</Typography>
            <Typography variant="h6">{url.shortenedUrl}</Typography>
            <Button size="small" onClick={() => handleCopy(url.shortenedUrl)}>
              Copy
            </Button>
          </CardContent>
        </Card>
      ))}
    </>
  );
};

export default ShortenedUrl;
