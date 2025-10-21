import { FaEye, FaTrash } from "react-icons/fa";
import { Accion, Columna, DataTable, EstadoPill } from "./components/DataTable.js";
import { FaPencil } from "react-icons/fa6";
import { useState, useEffect } from "react";
import type {RickMortyType} from "./Ricktypes.ts";
export default function App() {
	const [datos, setDatos] = useState<Array<RickMortyType>>([]);
  const API_URL = 'https://rickandmortyapi.com/api/character';
	const obtenerDatos = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      const personajes = data.results.map((p:any) => ({
      id: p.id,
      name: p.name,
      status: p.status,
      species: p.species,
      type: p.type,
      gender: p.gender,
      location: p.location.name,
      origin: p.origin, 
      image: p.image,
    }));
    setDatos(personajes);
    } catch (error) {
      console.log("Error al obtener los datos:", error);
    }
  };
  
  
	useEffect(() => {
		obtenerDatos();
	}, []); 
 
  const columnas: Array<Columna<RickMortyType>> = [
    { key: "name", encabezado: "Personaje", ordenable: true, render:
      (fila) => (<div className="flex items-center gap-3">
        <div className="flex flex-col">
        <span className="text-xs text-gray-500">ID: {fila.id}</span>
      </div>
        <img
        src={fila.image}
        alt={fila.name}
        className="w-10 h-10 rounded-full"
      />
      <span>{fila.name}</span>
      </div>), 
    },
    { key: "status", encabezado: "Estado", ordenable: true },
    { key: "species", encabezado: "Especie", ordenable: true },
    { key: "type", encabezado: "Tipo", ordenable: true },
    { key: "gender", encabezado: "Genero", ordenable: true, alineacion: "center" },
    { key: "location", encabezado: "Ubicacion", ordenable: true},
    {
      key: "origin",
      encabezado: "Origen",
      ordenable: true,
      render: (fila) => <EstadoPill etiqueta={fila.status} color={fila.colorEstado} />,
    },
    
  ];


  // Acciones (ver, editar, eliminar)
  const acciones: Array<Accion<RickMortyType>> = [
    { etiqueta: "Ver", icono: <FaEye size={16} />, onClick: (fila) => alert("Ver: " + fila.idTarea) },
    { etiqueta: "Editar", icono: <FaPencil size={16} />, onClick: (fila) => alert("Editar: " + fila.idTarea) },
    { etiqueta: "Eliminar", icono: <FaTrash size={16} />, onClick: (fila) => alert("Eliminar: " + fila.idTarea) },
  ];

  // Filtro visual (chip)
  const filtros = (
    <div className="flex items-center gap-2">
      <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium">
        Estado : Completado
      </span>
    </div>
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Bandeja de Tareas</h1>
      <DataTable<RickMortyType>
        columnas={columnas}
        datos={datos}
        acciones={acciones}
        filtrosUI={filtros}
        ordenInicial={{ key: "name", direccion: "asc" }}
        opcionesTamPagina={[5, 10, 20]}
      />
    </div>
  );
}
