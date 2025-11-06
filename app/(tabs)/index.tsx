import React from "react";
import { AppRegistry } from "react-native";
//import SettingsScreen from "../SettingsScreen";
//import ApplyRoleScreen from "../roles/ApplyRoleScreen";
import OpenningPage from "../onboarding/OpeningPage";

const App = () => {
  return <OpenningPage />;
};

AppRegistry.registerComponent("YourAppName", () => App);

export default App;
