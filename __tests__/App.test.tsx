/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';

jest.mock('../src/screens/HomeScreen', () => {
  const ReactLocal = require('react');
  const { Text } = require('react-native');

  return function HomeScreenMock() {
    return ReactLocal.createElement(Text, null, 'Home Screen');
  };
});

jest.mock('../src/screens/ListingsScreen', () => {
  const ReactLocal = require('react');
  const { Text } = require('react-native');

  return function ListingsScreenMock() {
    return ReactLocal.createElement(Text, null, 'Listings Screen');
  };
});

jest.mock('../src/screens/LoginScreen', () => {
  const ReactLocal = require('react');
  const { Text } = require('react-native');

  return function LoginScreenMock() {
    return ReactLocal.createElement(Text, null, 'Login Screen');
  };
});

jest.mock('../src/screens/RegistrationScreen', () => {
  const ReactLocal = require('react');
  const { Text } = require('react-native');

  return function RegistrationScreenMock() {
    return ReactLocal.createElement(Text, null, 'Registration Screen');
  };
});

jest.mock('../src/screens/NovelDetailsScreen', () => {
  const ReactLocal = require('react');
  const { Text } = require('react-native');

  return function NovelDetailsScreenMock() {
    return ReactLocal.createElement(Text, null, 'Novel Details Screen');
  };
});

jest.mock('../src/screens/ChaptersScreen', () => {
  const ReactLocal = require('react');
  const { Text } = require('react-native');

  return function ChaptersScreenMock() {
    return ReactLocal.createElement(Text, null, 'Chapters Screen');
  };
});

jest.mock('../src/screens/AccountScreen', () => {
  const ReactLocal = require('react');
  const { Text } = require('react-native');

  return function AccountScreenMock() {
    return ReactLocal.createElement(Text, null, 'Account Screen');
  };
});

import App from '../App';

test('renders correctly', async () => {
  let app;

  await ReactTestRenderer.act(async () => {
    app = ReactTestRenderer.create(<App />);
  });

  await ReactTestRenderer.act(async () => {
    app.unmount();
  });
});
