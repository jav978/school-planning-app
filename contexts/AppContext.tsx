"use client"

import type React from "react"
import { createContext, useContext, useReducer, useEffect } from "react"

// Types
export interface Planificacion {
  id: string
  docente: string
  materia: string
  año: string
  seccion: string
  periodo: string
  temaProyecto: string
  fechaCreacion: string
  estado: "activa" | "completada" | "borrador"
  progreso: number
  actividades: Actividad[]
}

export interface Actividad {
  id: string
  fecha: string
  tipo: "taller" | "contenido" | "evaluacion" | "evento"
  titulo: string
  descripcion: string
  ponderacion?: string
  completada: boolean
}

export interface Evaluacion {
  id: string
  planificacionId: string
  fecha: string
  contenido: string
  ponderacion: string
  tipo: "taller" | "examen" | "proyecto" | "actividad"
  estado: "pendiente" | "completada"
}

export interface Instrumento {
  id: string
  titulo: string
  descripcion: string
  aspectos: AspectosEvaluacion[]
  fechaCreacion: string
}

export interface AspectosEvaluacion {
  id: string
  aspecto: string
  ponderacion: number
  puntuacion: number
  descripcion?: string
}

// State
interface AppState {
  planificaciones: Planificacion[]
  evaluaciones: Evaluacion[]
  instrumentos: Instrumento[]
  isLoading: boolean
}

// Actions
type AppAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "ADD_PLANIFICACION"; payload: Planificacion }
  | { type: "UPDATE_PLANIFICACION"; payload: Planificacion }
  | { type: "DELETE_PLANIFICACION"; payload: string }
  | { type: "ADD_EVALUACION"; payload: Evaluacion }
  | { type: "UPDATE_EVALUACION"; payload: Evaluacion }
  | { type: "DELETE_EVALUACION"; payload: string }
  | { type: "ADD_INSTRUMENTO"; payload: Instrumento }
  | { type: "UPDATE_INSTRUMENTO"; payload: Instrumento }
  | { type: "DELETE_INSTRUMENTO"; payload: string }
  | {
      type: "LOAD_DATA"
      payload: { planificaciones: Planificacion[]; evaluaciones: Evaluacion[]; instrumentos: Instrumento[] }
    }

// Initial state
const initialState: AppState = {
  planificaciones: [],
  evaluaciones: [],
  instrumentos: [],
  isLoading: false,
}

// Reducer
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, isLoading: action.payload }

    case "ADD_PLANIFICACION":
      return { ...state, planificaciones: [...state.planificaciones, action.payload] }

    case "UPDATE_PLANIFICACION":
      return {
        ...state,
        planificaciones: state.planificaciones.map((p) => (p.id === action.payload.id ? action.payload : p)),
      }

    case "DELETE_PLANIFICACION":
      return {
        ...state,
        planificaciones: state.planificaciones.filter((p) => p.id !== action.payload),
      }

    case "ADD_EVALUACION":
      return { ...state, evaluaciones: [...state.evaluaciones, action.payload] }

    case "UPDATE_EVALUACION":
      return {
        ...state,
        evaluaciones: state.evaluaciones.map((e) => (e.id === action.payload.id ? action.payload : e)),
      }

    case "DELETE_EVALUACION":
      return {
        ...state,
        evaluaciones: state.evaluaciones.filter((e) => e.id !== action.payload),
      }

    case "ADD_INSTRUMENTO":
      return { ...state, instrumentos: [...state.instrumentos, action.payload] }

    case "UPDATE_INSTRUMENTO":
      return {
        ...state,
        instrumentos: state.instrumentos.map((i) => (i.id === action.payload.id ? action.payload : i)),
      }

    case "DELETE_INSTRUMENTO":
      return {
        ...state,
        instrumentos: state.instrumentos.filter((i) => i.id !== action.payload),
      }

    case "LOAD_DATA":
      return {
        ...state,
        planificaciones: action.payload.planificaciones,
        evaluaciones: action.payload.evaluaciones,
        instrumentos: action.payload.instrumentos,
      }

    default:
      return state
  }
}

// Context
const AppContext = createContext<{
  state: AppState
  dispatch: React.Dispatch<AppAction>
  // CRUD functions
  addPlanificacion: (planificacion: Omit<Planificacion, "id">) => void
  updatePlanificacion: (planificacion: Planificacion) => void
  deletePlanificacion: (id: string) => void
  addEvaluacion: (evaluacion: Omit<Evaluacion, "id">) => void
  updateEvaluacion: (evaluacion: Evaluacion) => void
  deleteEvaluacion: (id: string) => void
  addInstrumento: (instrumento: Omit<Instrumento, "id">) => void
  updateInstrumento: (instrumento: Instrumento) => void
  deleteInstrumento: (id: string) => void
  saveData: () => void
  loadData: () => void
  exportData: () => void
  importData: (file: File) => Promise<any>
  clearAllData: () => void
} | null>(null)

// Provider
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  useEffect(() => {
    loadData()
  }, [])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (state.planificaciones.length > 0 || state.evaluaciones.length > 0 || state.instrumentos.length > 0) {
        saveData()
      }
    }, 500) // Debounce saves by 500ms

    return () => clearTimeout(timeoutId)
  }, [state.planificaciones, state.evaluaciones, state.instrumentos])

  // CRUD functions
  const addPlanificacion = (planificacion: Omit<Planificacion, "id">) => {
    const newPlanificacion: Planificacion = {
      ...planificacion,
      id: Date.now().toString(),
    }
    dispatch({ type: "ADD_PLANIFICACION", payload: newPlanificacion })
  }

  const updatePlanificacion = (planificacion: Planificacion) => {
    dispatch({ type: "UPDATE_PLANIFICACION", payload: planificacion })
  }

  const deletePlanificacion = (id: string) => {
    dispatch({ type: "DELETE_PLANIFICACION", payload: id })
  }

  const addEvaluacion = (evaluacion: Omit<Evaluacion, "id">) => {
    const newEvaluacion: Evaluacion = {
      ...evaluacion,
      id: Date.now().toString(),
    }
    dispatch({ type: "ADD_EVALUACION", payload: newEvaluacion })
  }

  const updateEvaluacion = (evaluacion: Evaluacion) => {
    dispatch({ type: "UPDATE_EVALUACION", payload: evaluacion })
  }

  const deleteEvaluacion = (id: string) => {
    dispatch({ type: "DELETE_EVALUACION", payload: id })
  }

  const addInstrumento = (instrumento: Omit<Instrumento, "id">) => {
    const newInstrumento: Instrumento = {
      ...instrumento,
      id: Date.now().toString(),
    }
    dispatch({ type: "ADD_INSTRUMENTO", payload: newInstrumento })
  }

  const updateInstrumento = (instrumento: Instrumento) => {
    dispatch({ type: "UPDATE_INSTRUMENTO", payload: instrumento })
  }

  const deleteInstrumento = (id: string) => {
    dispatch({ type: "DELETE_INSTRUMENTO", payload: id })
  }

  const saveData = () => {
    try {
      const data = {
        planificaciones: state.planificaciones,
        evaluaciones: state.evaluaciones,
        instrumentos: state.instrumentos,
        lastSaved: new Date().toISOString(),
        version: "1.0",
      }

      // Validate data before saving
      if (
        !Array.isArray(data.planificaciones) ||
        !Array.isArray(data.evaluaciones) ||
        !Array.isArray(data.instrumentos)
      ) {
        throw new Error("Invalid data structure")
      }

      localStorage.setItem("school-planning-data", JSON.stringify(data))
      console.log("[v0] Data saved successfully at", data.lastSaved)
    } catch (error) {
      console.error("[v0] Error saving data:", error)
      // Could show user notification here in a real app
    }
  }

  const loadData = () => {
    try {
      const savedData = localStorage.getItem("school-planning-data")
      if (savedData) {
        const data = JSON.parse(savedData)

        // Data validation and migration
        if (data && typeof data === "object") {
          const validatedData = {
            planificaciones: Array.isArray(data.planificaciones) ? data.planificaciones : [],
            evaluaciones: Array.isArray(data.evaluaciones) ? data.evaluaciones : [],
            instrumentos: Array.isArray(data.instrumentos) ? data.instrumentos : [],
          }

          dispatch({ type: "LOAD_DATA", payload: validatedData })
          console.log("[v0] Data loaded successfully from localStorage")

          // Show last saved time if available
          if (data.lastSaved) {
            console.log("[v0] Last saved:", new Date(data.lastSaved).toLocaleString())
          }
        } else {
          throw new Error("Invalid saved data format")
        }
      } else {
        console.log("[v0] No saved data found, loading sample data")
        loadSampleData()
      }
    } catch (error) {
      console.error("[v0] Error loading data:", error)
      console.log("[v0] Loading sample data as fallback")
      loadSampleData()
    }
  }

  const loadSampleData = () => {
    const samplePlanificacion: Planificacion = {
      id: "1",
      docente: "JOSE ANTONIO VASQUEZ",
      materia: "COMPUTACIÓN",
      año: "3ER AÑO",
      seccion: "U",
      periodo: "2DO LAPSO ENERO-MARZO",
      temaProyecto: "DEFENSORES DE VIDA",
      fechaCreacion: "2024-01-08",
      estado: "activa",
      progreso: 75,
      actividades: [
        {
          id: "1",
          fecha: "2024-01-29",
          tipo: "taller",
          titulo: "Taller 1: Creación PowerPoint",
          descripcion: "Creación de una presentación PowerPoint DEFENSORES DE VIDA con herramientas avanzadas",
          ponderacion: "25% = 4.5 pts",
          completada: false,
        },
        {
          id: "2",
          fecha: "2024-02-05",
          tipo: "contenido",
          titulo: "Contenido 2: Diseño dispositivas",
          descripcion: "PowerPoint diseño de dispositivas, animaciones, transiciones y efectos visuales",
          completada: false,
        },
        {
          id: "3",
          fecha: "2024-02-19",
          tipo: "evento",
          titulo: "Carnavales",
          descripcion: "Celebración de carnavales - actividad especial",
          completada: false,
        },
      ],
    }

    const sampleEvaluaciones: Evaluacion[] = [
      {
        id: "1",
        planificacionId: "1",
        fecha: "2024-01-29",
        contenido: "Taller 1: Creación de una presentación PowerPoint DEFENSORES DE VIDA",
        ponderacion: "25% 4.5 pts",
        tipo: "taller",
        estado: "pendiente",
      },
      {
        id: "2",
        planificacionId: "1",
        fecha: "2024-02-19",
        contenido: "CARNAVALES - Actividad especial del período",
        ponderacion: "-",
        tipo: "actividad",
        estado: "pendiente",
      },
      {
        id: "3",
        planificacionId: "1",
        fecha: "2024-03-04",
        contenido: "Taller 3: Creación de un folleto informativo sobre la trata de personas",
        ponderacion: "25% 4.5 pts",
        tipo: "taller",
        estado: "pendiente",
      },
    ]

    const sampleInstrumento: Instrumento = {
      id: "1",
      titulo: "Instrumento de Evaluación - Folleto Digital",
      descripcion: "Evaluación de competencias digitales para la creación de material informativo",
      fechaCreacion: "2024-01-08",
      aspectos: [
        {
          id: "1",
          aspecto: "Contenido",
          ponderacion: 40,
          puntuacion: 8,
          descripcion:
            "Creación de un folleto digital, poster (TRÍPTICO) con la herramienta de ofimática Microsoft Publisher 2016. Debe incluir información relevante y bien estructurada.",
        },
        {
          id: "2",
          aspecto: "Responsabilidad",
          ponderacion: 20,
          puntuacion: 4,
          descripcion: "Cumplimiento de las normas establecidas y entrega puntual del trabajo asignado.",
        },
        {
          id: "3",
          aspecto: "Puntualidad",
          ponderacion: 20,
          puntuacion: 4,
          descripcion: "Entrega del trabajo en la fecha y hora establecida.",
        },
        {
          id: "4",
          aspecto: "Diseño",
          ponderacion: 20,
          puntuacion: 4,
          descripcion: "Calidad visual, uso apropiado de colores, fuentes y elementos gráficos.",
        },
      ],
    }

    dispatch({
      type: "LOAD_DATA",
      payload: {
        planificaciones: [samplePlanificacion],
        evaluaciones: sampleEvaluaciones,
        instrumentos: [sampleInstrumento],
      },
    })

    console.log("[v0] Sample data loaded successfully")
  }

  const exportData = () => {
    try {
      const data = {
        planificaciones: state.planificaciones,
        evaluaciones: state.evaluaciones,
        instrumentos: state.instrumentos,
        exportDate: new Date().toISOString(),
        version: "1.0",
      }

      const dataStr = JSON.stringify(data, null, 2)
      const dataBlob = new Blob([dataStr], { type: "application/json" })
      const url = URL.createObjectURL(dataBlob)

      const link = document.createElement("a")
      link.href = url
      link.download = `planificacion-escolar-backup-${new Date().toISOString().split("T")[0]}.json`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)

      console.log("[v0] Data exported successfully")
    } catch (error) {
      console.error("[v0] Error exporting data:", error)
    }
  }

  const importData = (file: File) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result as string)

          // Validate imported data
          if (
            data &&
            typeof data === "object" &&
            Array.isArray(data.planificaciones) &&
            Array.isArray(data.evaluaciones) &&
            Array.isArray(data.instrumentos)
          ) {
            dispatch({ type: "LOAD_DATA", payload: data })
            console.log("[v0] Data imported successfully")
            resolve(data)
          } else {
            throw new Error("Invalid file format")
          }
        } catch (error) {
          console.error("[v0] Error importing data:", error)
          reject(error)
        }
      }
      reader.onerror = () => reject(new Error("Error reading file"))
      reader.readAsText(file)
    })
  }

  const clearAllData = () => {
    try {
      localStorage.removeItem("school-planning-data")
      dispatch({
        type: "LOAD_DATA",
        payload: {
          planificaciones: [],
          evaluaciones: [],
          instrumentos: [],
        },
      })
      console.log("[v0] All data cleared successfully")
    } catch (error) {
      console.error("[v0] Error clearing data:", error)
    }
  }

  const value = {
    state,
    dispatch,
    addPlanificacion,
    updatePlanificacion,
    deletePlanificacion,
    addEvaluacion,
    updateEvaluacion,
    deleteEvaluacion,
    addInstrumento,
    updateInstrumento,
    deleteInstrumento,
    saveData,
    loadData,
    exportData,
    importData,
    clearAllData,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

// Hook
export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useApp must be used within an AppProvider")
  }
  return context
}
