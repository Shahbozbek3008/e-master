import { jest } from "@jest/globals";

jest.mock("react-native-mmkv", () => {
  const stores = new Map<string, Map<string, string>>();
  return {
    createMMKV: ({ id }: { id: string }) => {
      const data = stores.get(id) ?? new Map<string, string>();
      stores.set(id, data);
      return {
        getString: (key: string) => data.get(key),
        set: (key: string, value: string) => void data.set(key, String(value)),
        remove: (key: string) => data.delete(key),
        clearAll: () => data.clear(),
      };
    },
  };
});

jest.mock("expo-secure-store", () => {
  const data = new Map<string, string>();
  return {
    getItemAsync: async (key: string) => data.get(key) ?? null,
    setItemAsync: async (key: string, value: string) =>
      void data.set(key, value),
    deleteItemAsync: async (key: string) => void data.delete(key),
  };
});

jest.mock("expo-router", () => ({
  router: {
    push: jest.fn(),
    replace: jest.fn(),
    navigate: jest.fn(),
    back: jest.fn(),
  },
  useNavigation: () => ({ getParent: () => undefined }),
}));

jest.mock("react-native-worklets", () =>
  require("react-native-worklets/src/mock"),
);
jest.mock("react-native-reanimated", () =>
  require("react-native-reanimated/mock"),
);
require("react-native-gesture-handler/jestSetup");

jest.mock("@react-native-community/netinfo", () => ({
  addEventListener: () => () => undefined,
  fetch: async () => ({ isConnected: true }),
}));

// Map and bottom sheet are native views; screens under test only need them to render as plain views.
jest.mock("@maplibre/maplibre-react-native", () => {
  const { View } = require("react-native");
  const Stub = ({ children }: { children?: unknown }) => children ?? null;
  return {
    Map: View,
    Camera: Stub,
    GeoJSONSource: Stub,
    Layer: Stub,
    Marker: Stub,
    NativeUserLocation: Stub,
  };
});
jest.mock("@gorhom/bottom-sheet", () => require("@gorhom/bottom-sheet/mock"));
jest.mock("react-native-view-shot", () => ({ captureRef: jest.fn() }));

jest.mock(
  "react-native-safe-area-context",
  () => require("react-native-safe-area-context/jest/mock").default,
);
