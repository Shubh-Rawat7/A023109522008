import React, { useContext } from 'react';
import { BarChart, XAxis, YAxis, Tooltip, Bar, CartesianGrid } from 'recharts';
import { UrlContext } from '../context/UrlContext';


const AnalyticsChart: React.FC = () => {
  const { urls } = useContext(UrlContext);

  return (
    <BarChart width={600} height={300} data={urls}>
      <XAxis dataKey="shortenedUrl" />
      <YAxis />
      <Tooltip />
      <CartesianGrid strokeDasharray="3 3" />
      <Bar dataKey="clicks" fill="#8884d8" />
    </BarChart>
  );
};

export default AnalyticsChart;
