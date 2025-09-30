import React from "react";
import { Provider } from "react-redux";
import { store } from "./store/store";
import StudentManager from "./components/StudentManager";

export default function App() {
  return (
    <Provider store={store}>
      <div>
        <StudentManager />
      </div>
    </Provider>
  );
}
