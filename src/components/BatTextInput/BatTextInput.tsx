import React from 'react';
import { View, TextInput } from 'react-native';
import { styles } from './BatTextInputStyles';

interface BatTextInputProps {
  pass: string;
}

export function BatTextInput(props: BatTextInputProps) {
  return (
    <View>
        <TextInput style={styles.inputer} placeholder='Pass'
        value={props.pass}
        />
    </View>
  );
}