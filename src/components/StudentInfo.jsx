import { student } from "../data/kardexData";
import { studentData } from "../data/studentData";

export default function StudentInfo() {
  return (
    <div className="row pt-3">
      <div className="col-md-6">
        <h3 className="mb-0">Información del Alumno y Carrera</h3>
      </div>
      <div className="col-md-6">
        <p className="text-end mb-0">
          <strong>*** Este no es un Transcript Oficial ***</strong>
        </p>
      </div>
      <div className="col-md-12">
        <hr />
      </div>
      <div className="col-md-6">
        <div className="row">
          <div className="col-md-4 text-end">
            <strong>Nombre del Alumno:</strong>
          </div>
          <div className="col-md-8">
            {studentData.nombre} [{studentData.codigo}]
          </div>
        </div>
        <div className="row">
          <div className="col-md-4 text-end">
            <strong>Colegio:</strong>
          </div>
          <div className="col-md-8">{studentData.colegio}</div>
        </div>
        <div className="row">
          <div className="col-md-4 text-end">
            <strong>Carrera:</strong>
          </div>
          <div className="col-md-8">{studentData.carrera}</div>
        </div>
      </div>
      <div className="col-md-6">
        <div className="row">
          <div className="col-md-4 text-end">
            <strong>Campus:</strong>
          </div>
          <div className="col-md-8">{studentData.campus}</div>
        </div>
        <div className="row">
          <div className="col-md-4 text-end">
            <strong>Estatus:</strong>
          </div>
          <div className="col-md-8">{studentData.estatus}</div>
        </div>
        <div className="row">
          <div className="col-md-4 text-end">
            <strong>Atributos:</strong>
          </div>
          <div className="col-md-8">
            {student.atributos.map((atributo) => (
              <span key={atributo}>
                {atributo}
                <br />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
