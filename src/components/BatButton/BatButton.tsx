import React, {useState, useRef } from 'react';
import { Text, Pressable, Animated } from 'react-native';
import { styles } from './BatButtonStyles';
import { BatTextInput } from '../BatTextInput/BatTextInput';
import generatePassword from '../../services/passwordService';
import * as Clipboard from 'expo-clipboard';

export function BatButton() {
    const [pass, setPass] = useState('');

    const fadeAnim = useRef(new Animated.Value(0)).current;

    function handleGenerateButton() {
        let generateToken = generatePassword();
        setPass(generateToken);
    }

    const showToast = () => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
        }).start();

        setTimeout(() => {
            Animated.timing(fadeAnim, {
                toValue: 0,
                duration: 500,
                useNativeDriver: true,
            }).start();
        }, 2000);
    };

    function handleCopyButton() {
        if (pass) {
            Clipboard.setStringAsync(pass);
            showToast();
        } else {
            alert('Gere uma senha primeiro!');
        }
    }

  return (
    <>
        <BatTextInput pass={pass} />

        <Pressable 
        onPress={handleGenerateButton}
        style={styles.button}>
            <Text style={styles.text}>⚡ GENERATE</Text>
        </Pressable>

        <Pressable 
        onPress={handleCopyButton}
        style={styles.button}>
            <Text style={styles.text}>📄 COPY</Text>
        </Pressable>

        <Animated.View
            style={[
                styles.toastContainer,
                {
                    opacity: fadeAnim,
                },
            ]}
        >
            <Text style={styles.toastText}>Senha copiada!</Text>
        </Animated.View>
    </>
  );
}