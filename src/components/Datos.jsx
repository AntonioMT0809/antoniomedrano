function Lista({ datos, onDelete }) {

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <thead className="table-light">
          <tr>
            <th className="ps-4 py-3 text-secondary small fw-bold">ID?</th>
            <th className="py-3 text-secondary small fw-bold">MATERIA</th>
            <th className="py-3 text-secondary small fw-bold">ESPECIALIDAD</th>
            <th className="py-3 text-secondary small fw-bold">SEMESTRE</th>
            <th className="pe-4 py-3 text-secondary small fw-bold text-center">ACCIONES</th>
          </tr>
        </thead>
        <tbody>
          {
            datos.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-5 text-muted">
                  <div className="py-3">
                    <p className="mb-0">No se encontraron registros en la base de datos.</p>
                  </div>
                </td>
              </tr>
            ) : (
              datos.map((item) => (
                <tr key={item.id}>
                  <td className="ps-4 fw-bold text-primary">{item.idPersonalizado || item.id || '-'}</td>
                  <td className="fw-medium">{item.materia || item.Materia || '-'}</td>
                  <td>{item.especialidad || item.Especialidad || item.Carrera || '-'}</td>
                  <td>
                    <span className="badge bg-light text-dark border">
                      {item.semestre || item.Semestre || '-'}
                    </span>
                  </td>
                  <td className="pe-4 text-center">
                    <button 
                      className="btn btn-outline-danger btn-sm border-0" 
                      onClick={() => onDelete(item.id)}
                      title="Eliminar registro"
                    >
                      <i className="bi bi-trash"></i> Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )
          }
        </tbody>
      </table>
    </div>
  )
}

export default Lista