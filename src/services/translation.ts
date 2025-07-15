import { translate } from '@vitalets/google-translate-api';
import { TranslationResponse } from '../types';

export const translateText = async (
  text: string,
  targetLanguage: string
): Promise<TranslationResponse> => {
  try {
    const response = await translate(text, { to: targetLanguage });

    // Type assertion to bypass TS error and access raw data safely
    const rawData = response.raw as unknown as any[];
    const detectedLang: string = rawData?.[2] ?? 'unknown';

    return {
      originalText: text,
      translatedText: response.text,
      language: detectedLang,
    };
  } catch (error: unknown) {
    if (error instanceof Error) {
      throw new Error(`Translation failed: ${error.message}`);
    } else {
      throw new Error('Translation failed: Unknown error');
    }
  }
};

export const translateTexts = async (
  texts: string[],
  targetLanguage: string
): Promise<TranslationResponse[]> => {
  const translationPromises = texts.map(text =>
    translateText(text, targetLanguage)
  );
  return Promise.all(translationPromises);
};
