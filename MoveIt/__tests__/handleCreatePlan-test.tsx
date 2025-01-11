import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import CreatePlan from '../app/(tabs)/createPlan';
import { useNavigation } from '@react-navigation/native';

// Mock the navigation
jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  useNavigation: () => ({
    navigate: jest.fn(),
    setOptions: jest.fn(),
  }),
}));

// Mock the API calls
jest.mock('@/api/exerciseDB', () => ({
  getExercises: jest.fn(() => Promise.resolve([])),
}));

jest.mock('@/api/restDB', () => ({
  addTrainingPlan: jest.fn(() => Promise.resolve({})),
}));

describe('CreatePlan', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should alert the user if no plan name is entered', async () => {
    const alert = jest.fn();
    global.alert = alert;

    let component;
    render(
      <NavigationContainer>
        <CreatePlan ref={(ref) => { component = ref; }} />
      </NavigationContainer>
    );

    // Wait for component to mount and effects to run
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });

    // Call handleCreatePlan directly on the component instance
    await act(async () => {
      await component.handleCreatePlan();
    });

    expect(alert).toHaveBeenCalledWith('Please enter a plan name.');
  });

  it('should alert the user if no exercises are selected', async () => {
    const alert = jest.fn();
    global.alert = alert;

    let component;
    const { getByPlaceholderText } = render(
      <NavigationContainer>
        <CreatePlan ref={(ref) => { component = ref; }} />
      </NavigationContainer>
    );

    // Wait for component to mount and effects to run
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });

    fireEvent.changeText(getByPlaceholderText('Plan Name'), 'TestPlan');

    // Call handleCreatePlan directly on the component instance
    await act(async () => {
      await component.handleCreatePlan();
    });

    expect(alert).toHaveBeenCalledWith('Please select at least one exercise.');
  });
});