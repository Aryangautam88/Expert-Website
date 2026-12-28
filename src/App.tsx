import { SessionProvider } from './SessionProvider';
import Home from './Home';

export function App() {
  return <SessionProvider><Home /></SessionProvider>;
}

export default App;
