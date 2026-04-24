"use client";
import { useEffect } from "react";
import { useDispatch,useSelector } from "react-redux";
import {AppDispatch,RootState  } from "../store";
import { loadCart } from "./CartThunks";

export default function UserPage() {
 const dispatch = useDispatch<AppDispatch>();
 // Access the state variables
  const loading = useSelector((state: RootState) => state.cart.loading);
  const initialized = useSelector((state: RootState) => state.cart.initialized);

  useEffect(() => {
    if(!loading && !initialized){
       dispatch(loadCart());
    console.log("Cart loaded at:", new Date().toLocaleString());
    }
  }, [dispatch,loading,initialized]);

  return (
    <></>
  );
}
