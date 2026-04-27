"use client";
import { useEffect } from "react";
import { useDispatch,useSelector } from "react-redux";
import {AppDispatch,RootState  } from "../store";
import { loadCart } from "./CartThunks";
import { selectCartInitialized } from "./cartSelectors";

export default function CartInitializer() {
  const dispatch = useDispatch<AppDispatch>();
  const initialized = useSelector(selectCartInitialized);
  useEffect(() => {
    if (!initialized) {
      dispatch(loadCart());
      console.log("Cart loaded once:", new Date().toLocaleString());
    }
  }, [initialized, dispatch]);

  return null;
}
