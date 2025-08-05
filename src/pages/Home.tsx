import React from 'react';
import UrlForm from '../components/Forms';
import ShortenedUrl from '../components/ShortenedUrl';

const Home: React.FC = () => (
  <>
    <h1>URL Shortener</h1>
    <UrlForm />
    <ShortenedUrl />
  </>
);

export default Home;

