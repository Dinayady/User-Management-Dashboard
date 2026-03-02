import { UsersProvider } from './context/UsersProvider';

import { Users } from './screens/Users/Users';

export function App() {
  return (
    <UsersProvider>
      <Users />
    </UsersProvider>
  );
};
