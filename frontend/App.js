import React, { useEffect, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import * as Font from 'expo-font';
import { Ionicons } from '@expo/vector-icons';
import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider, useAuth } from './src/navigation/AuthContext';
import Loading from './src/components/Loading';

// Main App component
const App = () => {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  // Load fonts
  useEffect(() => {
    const loadFonts = async () => {
      try {
        await Font.loadAsync({
          // Load Ionicons
          ...Ionicons.font,
          
          // We'll add custom fonts later
        });
        setFontsLoaded(true);
      } catch (error) {
        console.error('Error loading fonts:', error);
        // Continue without custom fonts if there's an error
        setFontsLoaded(true);
      }
    };

    loadFonts();
  }, []);

  // Show loading screen while fonts are loading
  if (!fontsLoaded) {
    return <Loading fullScreen message="Loading..." />;
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </SafeAreaProvider>
  );
};

// App content with authentication context
const AppContent = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <Loading fullScreen message="Loading..." />;
  }

  return <AppNavigator isAuthenticated={isAuthenticated} />;
};

export default App;