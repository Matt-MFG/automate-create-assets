import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import styles from 'app/App.module.scss';
import CampaignDashboard from '../components/CampaignDashboard';

export function App() {
  return (
    <BrowserRouter>
      <div className={styles.container}>
        <div className={styles.pageContent}>
          <Routes>
            <Route path="/" element={<CampaignDashboard />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
