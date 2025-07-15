import { translate as googleTranslate } from 'google-translate-api'; // Import Google Translate API
import { TranslationResponse } from '../types'; // Import the TranslationResponse type

// Function to handle translation requests
export const translateText = async (text: string, targetLanguage: string): Promise<TranslationResponse> => {
    try {
        const response = await googleTranslate(text, { to: targetLanguage });
        return {
            originalText: text,
            translatedText: response.text,
            language: response.from.language.iso,
        };
    } catch (error) {
        throw new Error(`Translation failed: ${error.message}`);
    }
};

// Function to handle batch translation requests
export const translateTexts = async (texts: string[], targetLanguage: string): Promise<TranslationResponse[]> => {
    const translationPromises = texts.map(text => translateText(text, targetLanguage));
    return Promise.all(translationPromises);
};