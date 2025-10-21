export type RickMortyType = {
  id: number,
  name: string,
  status: string,
  species:string,
  type: string,
  gender: string,
  origin: {
    name: string,
    url: string
  },
  location: {
    name: string,
    url: string
  }
  colorEstado: "verde" | "amarillo" | "rojo" | "azul" | "gris";
  image: string,
}