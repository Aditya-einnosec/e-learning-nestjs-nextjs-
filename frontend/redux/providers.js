"use client"

import { stores } from "./store";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setLoggedIn } from "./slice";
const { Provider } = require("react-redux");

function InitializeState({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const checkLoginStatus = () => {
      const cookies = document.cookie.split(';');
      const accessToken = cookies.find(cookie => cookie.trim().startsWith('access_token='));
      const isLoggedIn = !!accessToken;
      dispatch(setLoggedIn(isLoggedIn));
    };

    checkLoginStatus();
  }, [dispatch]);

  return <>{children}</>;
}

export function Providers({children}) {
    return (
      <Provider store={stores}>
        <InitializeState>
          {children}
        </InitializeState>
      </Provider>
    )
};
