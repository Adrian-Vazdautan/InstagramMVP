import '@mantine/core/styles.css'; // Обязательно для стилей v7
import { MantineProvider } from '@mantine/core';
import { InstagramLanding } from './components/InstagramLanding';

function App() {
  return (
    <MantineProvider defaultColorScheme="light">
      <InstagramLanding />
    </MantineProvider>
  );
}

export default App;