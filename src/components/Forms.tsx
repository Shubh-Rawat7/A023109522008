import React, { useState, useContext } from 'react';
import { TextField, Button } from '@mui/material';

import { v4 as uuidv4 } from 'uuid';
import { UrlContext } from '../context/UrlContext';

const UrlForm: React.FC = () => {
  const [url, setUrl] = useState('');
  const { addUrl } = useContext(UrlContext);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    const shortened = `short.ly/${uuidv4().slice(0, 6)}`;
    addUrl({ id: uuidv4(), originalUrl: url, shortenedUrl: shortened, clicks: 0, createdAt: new Date() });
    setUrl('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <TextField
        label="Enter URL"
        variant="outlined"
        fullWidth
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        sx={{ mb: 2 }}
      />
      <Button variant="contained" color="primary" type="submit" fullWidth>
        Shorten URL
      </Button>
    </form>
  );
};

export default UrlForm;

