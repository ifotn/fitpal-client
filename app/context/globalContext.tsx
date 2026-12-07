'use client';

import { createContext, useContext,  ReactNode,  useState } from "react";

type GlobalContextType = {
    // create global username var & setter
    username: string;
    setUsername: (name: string) => void;
}

// make public
export const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

// create wrapper to expose to all other components in layout
export function GlobalProvider({ children }: { children: ReactNode}) {
    const [username, setUsername] = useState<string>('');

    return (
      <GlobalContext.Provider value={{ username, setUsername }}>
        {children}
        </GlobalContext.Provider>
    );
}

// allow other components to call or use this context file
export function useGlobalContext() {
    const context = useContext(GlobalContext);
    if (!context) throw new Error('Context needs a Provider');
    return context;
}