jest.mock('react-native', () => ({
  TurboModuleRegistry: {
    getEnforcing: jest.fn(),
  },
}));

import {
  ResponseType,
  ScannerMode,
  ScanDocumentResponseStatus,
} from '../index';

describe('public API constants', () => {
  it('exposes the supported scanner modes', () => {
    expect(ScannerMode.BASE).toBe('base');
    expect(ScannerMode.BASE_WITH_FILTER).toBe('base_with_filter');
    expect(ScannerMode.FULL).toBe('full');
  });

  it('preserves existing exported constants', () => {
    expect(ResponseType.ImageFilePath).toBe('imageFilePath');
    expect(ScanDocumentResponseStatus.Success).toBe('success');
  });
});
