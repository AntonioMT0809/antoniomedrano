import { useState, useEffect } from 'react'
import Lista from './components/Datos'
import { addMateria, subscribeToMaterias, deleteMateria } from './firebase'

function App() {
  const [materias, setMaterias] = useState([])
  const [busqueda, setBusqueda] = useState('')
  const [nuevaMateria, setNuevaMateria] = useState({
    idPersonalizado: '',
    materia: '',
    especialidad: '',
    semestre: ''
  })

  useEffect(() => {
    const unsubscribe = subscribeToMaterias((data) => {
      setMaterias(data)
    })
    return () => unsubscribe()
  }, [])

  const handleChange = (e) => {
    setNuevaMateria({
      ...nuevaMateria,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (nuevaMateria.materia && nuevaMateria.especialidad && nuevaMateria.semestre) {
      try {
        await addMateria(nuevaMateria)
        setNuevaMateria({ idPersonalizado: '', materia: '', especialidad: '', semestre: '' })
      } catch (error) {
        alert("Error al subir la información.")
      }
    } else {
      alert("Por favor llena los campos obligatorios")
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de eliminar este registro?")) {
      await deleteMateria(id)
    }
  }

  const materiasFiltradas = materias.filter(m => {
    const materiaStr = (m.materia || m.Materia || "").toLowerCase();
    const especialidadStr = (m.especialidad || m.Especialidad || m.Carrera || "").toLowerCase();
    const searchStr = busqueda.toLowerCase();
    return materiaStr.includes(searchStr) || especialidadStr.includes(searchStr);
  })

  return (
    <div className="bg-light min-vh-100 pb-5">
      {/* Navbar con Bootstrap */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow mb-4">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">🎓 SISTEMA ESCOLAR</a>
          <div className="ms-auto w-50">
            <input
              className="form-control"
              type="search"
              placeholder="🔍 Buscar materia o carrera..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
        </div>
      </nav>

      <div className="container">
        <div className="row">
          {/* Card del Formulario */}
          <div className="col-lg-4 col-md-12 mb-4">
            <div className="card border-0 shadow-sm rounded-3">
              <div className="card-header bg-white border-0 py-3">
                <h5 className="card-title mb-0 fw-bold text-primary">Añadir Nuevo Registro</h5>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label text-secondary small fw-bold">ID / CÓDIGO</label>
                    <input
                      type="text"
                      className="form-control form-control-lg bg-light border-0"
                      name="idPersonalizado"
                      placeholder="Ej: MAT-101"
                      value={nuevaMateria.idPersonalizado}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label text-secondary small fw-bold">MATERIA *</label>
                    <input
                      type="text"
                      className="form-control form-control-lg bg-light border-0"
                      name="materia"
                      placeholder="Nombre de la materia"
                      value={nuevaMateria.materia}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label text-secondary small fw-bold">ESPECIALIDAD / CARRERA *</label>
                    <input
                      type="text"
                      className="form-control form-control-lg bg-light border-0"
                      name="especialidad"
                      placeholder="Carrera"
                      value={nuevaMateria.especialidad}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label text-secondary small fw-bold">SEMESTRE *</label>
                    <input
                      type="text"
                      className="form-control form-control-lg bg-light border-0"
                      name="semestre"
                      placeholder="Ej: Semestre"
                      value={nuevaMateria.semestre}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg w-100 shadow-sm fw-bold">
                    Guardar
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Card de la Tabla */}
          <div className="col-lg-8 col-md-12">
            <div className="card border-0 shadow-sm rounded-3">
              <div className="card-header bg-white border-0 py-3 d-flex justify-content-between align-items-center">
                <h5 className="card-title mb-0 fw-bold text-primary">Registros en Base de Datos</h5>
                <span className="badge bg-primary rounded-pill">{materiasFiltradas.length} items</span>
              </div>
              <div className="card-body p-0">
                <Lista datos={materiasFiltradas} onDelete={handleDelete} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
