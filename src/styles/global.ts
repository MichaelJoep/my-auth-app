// src/styles/global.ts
import { StyleSheet } from 'react-native';
import colors from './colors';

export default StyleSheet.create({
  inputWrapper: { marginVertical: 8 },
  label: { fontSize: 12, color: colors.muted, marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#E5E7EB', padding: 14, borderRadius: 12, backgroundColor: '#fff' },
  inputError: { borderColor: colors.error },
  errorText: { color: colors.error, marginTop: 6 },
  primaryButton: { marginTop: 18, backgroundColor: colors.purple, padding: 14, borderRadius: 12, alignItems: 'center' },
  primaryButtonText: { color: colors.white, fontWeight: '600' },
  buttonDisabled: { opacity: 0.5 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  modalCard: { backgroundColor: colors.white, width: '80%', padding: 20, borderRadius: 12, alignItems: 'center' },
  modalTitle: { fontSize: 18, fontWeight: '700' },
  modalMessage: { marginVertical: 12, color: colors.muted, textAlign: 'center' },
  modalButton: { marginTop: 6, paddingVertical: 8, paddingHorizontal: 18, backgroundColor: colors.purple, borderRadius: 10 },
  modalButtonText: { color: '#fff' },
});
