import * as Sharing from 'expo-sharing';
import { Asset } from 'expo-asset';
import { Platform, Linking } from 'react-native';

export const downloadCV = async () => {
  try {
    if (Platform.OS === 'web') {
      // على الويب: افتح رابط مباشر للملف من مجلد public
      Linking.openURL('/cv.pdf');
      return;
    }
    // على الموبايل: تحقق من توفر المشاركة
    if (!(await Sharing.isAvailableAsync())) {
      alert('Sharing not available on this device');
      return;
    }
    // حمّل ملف CV من مجلد assets
    const asset = Asset.fromModule(require('../assets/cv.pdf'));
    await asset.downloadAsync(); // ده بيعمل resolve للـ localUri

    // افتح شاشة المشاركة مباشرة
    await Sharing.shareAsync(asset.localUri, {
      mimeType: 'application/pdf',
      dialogTitle: 'Share CV',
    });
  } catch (error) {
    console.log('Error sharing CV:', error);
  }
};
