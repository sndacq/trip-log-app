import type { ReactNode } from 'react';

import type { Route } from '../types';

export type AppProviderProps = {
  children: ReactNode;
};

export type AppContextValues = {
  routes: Route[];
  fetchRoutes: () => void;
}

export type DialogContextValues = {
  showDialog: () => void;
  hideDialog: () => void;
};
