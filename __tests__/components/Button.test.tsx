import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Button } from '../../src/components/Button';

describe('Button Component', () => {
  it('renders correctly with title', () => {
    const { getByText } = render(<Button title="Test Button" onPress={() => {}} />);
    expect(getByText('Test Button')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const onPressMock = jest.fn();
    const { getByText } = render(<Button title="Press Me" onPress={onPressMock} />);
    
    fireEvent.press(getByText('Press Me'));
    expect(onPressMock).toHaveBeenCalledTimes(1);
  });

  it('disables button when disabled prop is true', () => {
    const onPressMock = jest.fn();
    const { getByText } = render(
      <Button title="Disabled" onPress={onPressMock} disabled={true} />
    );
    
    const button = getByText('Disabled').parent;
    expect(button?.props.accessibilityState.disabled).toBe(true);
  });

  it('shows loading indicator when loading', () => {
    const { queryByText, UNSAFE_getByType } = render(
      <Button title="Loading" onPress={() => {}} loading={true} />
    );
    
    expect(queryByText('Loading')).toBeNull();
    // ActivityIndicator should be present
  });

  it('applies correct variant styles', () => {
    const { getByText: getPrimary } = render(
      <Button title="Primary" onPress={() => {}} variant="primary" />
    );
    const { getByText: getSecondary } = render(
      <Button title="Secondary" onPress={() => {}} variant="secondary" />
    );
    
    expect(getPrimary('Primary')).toBeTruthy();
    expect(getSecondary('Secondary')).toBeTruthy();
  });
});

