import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './navigation/AppNavigator';
import { GlobalStyles } from './styles/global';

const App = () => {
  return (
    <NavigationContainer>
      <GlobalStyles />
      <AppNavigator />
    </NavigationContainer>
  );
};

export default App;