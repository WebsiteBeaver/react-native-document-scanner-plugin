import { useState } from 'react';
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import DocumentScanner, {
  ScannerMode,
} from 'react-native-document-scanner-plugin';

const scannerModes = [
  { mode: ScannerMode.BASE, label: 'Base' },
  { mode: ScannerMode.BASE_WITH_FILTER, label: 'Base with filter' },
  { mode: ScannerMode.FULL, label: 'Full' },
];

export default () => {
  const [scannedImage, setScannedImage] = useState<string>();
  const [scannerMode, setScannerMode] = useState(ScannerMode.FULL);

  const scanDocument = async () => {
    const options = Platform.OS === 'android' ? { scannerMode } : undefined;
    const { scannedImages } = await DocumentScanner.scanDocument(options);

    if (scannedImages && scannedImages.length > 0) {
      setScannedImage(scannedImages[0]);
    }
  };

  return (
    <View style={styles.container}>
      {Platform.OS === 'android' && (
        <View style={styles.controls}>
          <Text style={styles.title}>Scanner mode</Text>
          <View style={styles.modeSelector}>
            {scannerModes.map(({ mode, label }) => (
              <Pressable
                key={mode}
                onPress={() => setScannerMode(mode)}
                style={[
                  styles.modeButton,
                  scannerMode === mode && styles.selectedModeButton,
                ]}
              >
                <Text
                  style={[
                    styles.modeButtonText,
                    scannerMode === mode && styles.selectedModeButtonText,
                  ]}
                >
                  {label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      )}

      <Pressable onPress={scanDocument} style={styles.scanButton}>
        <Text style={styles.scanButtonText}>Scan document</Text>
      </Pressable>

      {scannedImage && (
        <Image
          resizeMode="contain"
          style={styles.image}
          source={{ uri: scannedImage }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  controls: {
    marginTop: 24,
  },
  title: {
    marginBottom: 8,
    fontSize: 18,
    fontWeight: '600',
  },
  modeSelector: {
    gap: 8,
  },
  modeButton: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#777',
    borderRadius: 6,
  },
  selectedModeButton: {
    backgroundColor: '#222',
    borderColor: '#222',
  },
  modeButtonText: {
    textAlign: 'center',
    color: '#222',
  },
  selectedModeButtonText: {
    color: '#fff',
  },
  scanButton: {
    marginTop: 16,
    padding: 14,
    borderRadius: 6,
    backgroundColor: '#1976d2',
  },
  scanButtonText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: '600',
  },
  image: {
    flex: 1,
    width: '100%',
    marginTop: 24,
  },
});
