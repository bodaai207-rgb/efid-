import React, { createContext, useContext, useState, useEffect } from 'react';
import { Team, MarketingItem, ResourceItem, Poll } from '../types';
import { TEAMS_DATA, MARKETING_FEEDS, MOCK_RESOURCES, INITIAL_POLL } from '../constants';

interface DataContextType {
  teams: Team[];
  marketingFeeds: MarketingItem[];
  resources: ResourceItem[];
  poll: Poll;
  updateTeam: (updatedTeam: Team) => void;
  addMarketingItem: (item: MarketingItem) => void;
  deleteMarketingItem: (id: string) => void;
  addResource: (item: ResourceItem) => void;
  deleteResource: (id: string) => void;
  updatePoll: (poll: Poll) => void;
  resetData: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize state from LocalStorage or Constants
  const [teams, setTeams] = useState<Team[]>(() => {
    const saved = localStorage.getItem('efid_teams');
    return saved ? JSON.parse(saved) : TEAMS_DATA;
  });

  const [marketingFeeds, setMarketingFeeds] = useState<MarketingItem[]>(() => {
    const saved = localStorage.getItem('efid_marketing');
    return saved ? JSON.parse(saved) : MARKETING_FEEDS;
  });

  const [resources, setResources] = useState<ResourceItem[]>(() => {
    const saved = localStorage.getItem('efid_resources');
    return saved ? JSON.parse(saved) : MOCK_RESOURCES;
  });

  const [poll, setPoll] = useState<Poll>(() => {
    const saved = localStorage.getItem('efid_poll');
    return saved ? JSON.parse(saved) : INITIAL_POLL;
  });

  // Persistence Effects
  useEffect(() => localStorage.setItem('efid_teams', JSON.stringify(teams)), [teams]);
  useEffect(() => localStorage.setItem('efid_marketing', JSON.stringify(marketingFeeds)), [marketingFeeds]);
  useEffect(() => localStorage.setItem('efid_resources', JSON.stringify(resources)), [resources]);
  useEffect(() => localStorage.setItem('efid_poll', JSON.stringify(poll)), [poll]);

  // Actions
  const updateTeam = (updatedTeam: Team) => {
    setTeams(prev => prev.map(t => t.id === updatedTeam.id ? updatedTeam : t));
  };

  const addMarketingItem = (item: MarketingItem) => {
    setMarketingFeeds(prev => [item, ...prev]);
  };

  const deleteMarketingItem = (id: string) => {
    setMarketingFeeds(prev => prev.filter(item => item.id !== id));
  };

  const addResource = (item: ResourceItem) => {
    setResources(prev => [item, ...prev]);
  };

  const deleteResource = (id: string) => {
    setResources(prev => prev.filter(item => item.id !== id));
  };

  const updatePoll = (updatedPoll: Poll) => {
    setPoll(updatedPoll);
  };

  const resetData = () => {
    setTeams(TEAMS_DATA);
    setMarketingFeeds(MARKETING_FEEDS);
    setResources(MOCK_RESOURCES);
    setPoll(INITIAL_POLL);
    localStorage.clear();
  };

  return (
    <DataContext.Provider value={{
      teams,
      marketingFeeds,
      resources,
      poll,
      updateTeam,
      addMarketingItem,
      deleteMarketingItem,
      addResource,
      deleteResource,
      updatePoll,
      resetData
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within a DataProvider');
  return context;
};