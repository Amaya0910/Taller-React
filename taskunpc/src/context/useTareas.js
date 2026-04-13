import { useContext } from "react";
import { TareasContext } from "./TareasContext";

export function useTareas() {
  return useContext(TareasContext);
}
