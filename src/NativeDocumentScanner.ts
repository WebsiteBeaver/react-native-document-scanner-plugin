import { TurboModuleRegistry, type TurboModule } from 'react-native';

export interface Spec extends TurboModule {
  scanDocument(options: ScanDocumentOptions): Promise<ScanDocumentResponse>;
}

export enum ScannerMode {
  /**
   * Basic scanning features such as capture, auto rotation, crop, and page
   * reordering. Android only.
   */
  BASE = 'base',

  /**
   * Basic scanning features plus image filters. Android only.
   */
  BASE_WITH_FILTER = 'base_with_filter',

  /**
   * The full scanner feature set, including ML-enabled image cleaning.
   * Android only and the default mode.
   */
  FULL = 'full',
}

export interface ScanDocumentOptions {
  /**
   * The quality of the cropped image from 0 - 100. 100 is the best quality.
   * @default: 100
   */
  croppedImageQuality?: number;

  /**
   * Android only: The maximum number of photos an user can take (not counting photo retakes)
   * @default: undefined
   */
  maxNumDocuments?: number;

  /**
   * Android only: The scanner feature set to enable.
   * @default: ScannerMode.FULL
   */
  scannerMode?: ScannerMode;

  /**
   * The response comes back in this format on success. It can be the document
   * scan image file paths or base64 images.
   * @default: ResponseType.ImageFilePath
   */
  responseType?: ResponseType;
}

export enum ResponseType {
  /**
   * Use this response type if you want document scan returned as base64 images.
   */
  Base64 = 'base64',

  /**
   * Use this response type if you want document scan returned as inmage file paths.
   */
  ImageFilePath = 'imageFilePath',
}

export interface ScanDocumentResponse {
  /**
   * This is an array with either file paths or base64 images for the
   * document scan.
   */
  scannedImages?: string[];

  /**
   * The status lets you know if the document scan completes successfully,
   * or if the user cancels before completing the document scan.
   */
  status?: ScanDocumentResponseStatus;
}

export enum ScanDocumentResponseStatus {
  /**
   * The status comes back as success if the document scan completes
   * successfully.
   */
  Success = 'success',

  /**
   * The status comes back as cancel if the user closes out of the camera
   * before completing the document scan.
   */
  Cancel = 'cancel',
}

export default TurboModuleRegistry.getEnforcing<Spec>('DocumentScanner');
