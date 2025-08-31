import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: 'bold',
    letterSpacing: 0.25,
    color: '#D5BF3C'
  },
  button: {
    marginTop: 10,
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 4,
    elevation: 3,
    backgroundColor: 'black',
    alignContent: 'center',
  },
  toastContainer: {
      position: 'absolute',
      bottom: -50,
      alignSelf: 'center',
      backgroundColor: '#2E7D32',
      paddingHorizontal: 20,
      paddingVertical: 10,
      borderRadius: 25,
      elevation: 5,
  },
  toastText: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: 'bold',
  },
});