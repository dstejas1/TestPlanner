import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

type Connections = {
  jira: boolean;
  llm: boolean;
};

type ConnectionContextType = {
  connections: Connections;
  setConnections: React.Dispatch<React.SetStateAction<Connections>>;
};

export const ConnectionContext = createContext<ConnectionContextType | null>(null);

export const useConnections = () => {
  const ctx = useContext(ConnectionContext);
  if (!ctx) throw new Error('useConnections must be used within ConnectionProvider');
  return ctx;
};

export const ConnectionProvider = ({ children }: { children: ReactNode }) => {
  const [connections, setConnections] = useState({ jira: false, llm: false });
  return (
    <ConnectionContext.Provider value={{ connections, setConnections }}>
      {children}
    </ConnectionContext.Provider>
  );
};
