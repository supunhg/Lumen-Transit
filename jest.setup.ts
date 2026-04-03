import "@testing-library/jest-native/extend-expect";

jest.mock("react-native-reanimated", () => require("react-native-reanimated/mock"));

jest.mock("@expo/vector-icons", () => {
  const mockReact = require("react");

  return {
    MaterialCommunityIcons: () => mockReact.createElement(mockReact.Fragment, null)
  };
});
