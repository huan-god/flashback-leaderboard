import { recognizeManeImage } from './mane-screenshot.js';
import { recognizeFlashbackScreenshot as recognizeFlashbackImage } from './flashback-screenshot.js';
import { readScreenshot } from './screenshot-frame.js';

globalThis.__R1999_OCR__ = {
  recognizeManeScreenshot: (source, crop) => readScreenshot(source, recognizeManeImage, crop, 1600),
  recognizeFlashbackScreenshot: (source, crop) => readScreenshot(source, recognizeFlashbackImage, crop)
};
