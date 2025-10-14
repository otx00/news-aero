import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Input } from '../../src/components/Input';

describe('Input Component', () => {
  it('renders correctly with label', () => {
    const { getByText } = render(
      <Input label="Email" onChangeText={() => {}} value="" />
    );
    expect(getByText('Email')).toBeTruthy();
  });

  it('calls onChangeText when text changes', () => {
    const onChangeTextMock = jest.fn();
    const { getByPlaceholderText } = render(
      <Input
        placeholder="Enter email"
        onChangeText={onChangeTextMock}
        value=""
      />
    );
    
    fireEvent.changeText(getByPlaceholderText('Enter email'), 'test@example.com');
    expect(onChangeTextMock).toHaveBeenCalledWith('test@example.com');
  });

  it('displays error message when error prop is provided', () => {
    const { getByText } = render(
      <Input
        label="Password"
        value=""
        onChangeText={() => {}}
        error="Password is required"
      />
    );
    
    expect(getByText('Password is required')).toBeTruthy();
  });

  it('displays helper text when provided', () => {
    const { getByText } = render(
      <Input
        label="Username"
        value=""
        onChangeText={() => {}}
        helperText="Choose a unique username"
      />
    );
    
    expect(getByText('Choose a unique username')).toBeTruthy();
  });
});

