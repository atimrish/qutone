import { DarkTheme, DarkTheme as NavigationDarkTheme } from '@react-navigation/native';
import { StatusBar, useColorScheme } from 'react-native';
import { MD3LightTheme, PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { TabNavigation } from './navigation/RootTabs';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  const CombinedDarkTheme: typeof DarkTheme = {
    dark: true,
    colors: {
      primary: MD3LightTheme.colors.primary,
      background: MD3LightTheme.colors.background,
      card: MD3LightTheme.colors.surface,
      text: MD3LightTheme.colors.onSurface,
      border: MD3LightTheme.colors.outline,
      notification: MD3LightTheme.colors.error,
    },
    fonts: NavigationDarkTheme.fonts, // берём fonts именно от Navigation
  };

  return (
    <SafeAreaProvider>
      <PaperProvider theme={MD3LightTheme}>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <TabNavigation theme={CombinedDarkTheme} />
      </PaperProvider>
    </SafeAreaProvider>
  );
}

export default App;
