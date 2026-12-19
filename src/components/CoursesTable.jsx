import { useMemo, useState } from "react";
import { courses, gradeNote } from "../data/kardexData";

function GradeCell({ nota, pending }) {
  if (pending) {
    const letter = nota === "*" ? "" : nota;
    return (
      <span className="text-danger">
        {letter}
        <span>*</span>
      </span>
    );
  }
  return nota;
}

export default function CoursesTable() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) {
      return courses;
    }
    return courses.filter((course) =>
      [course.materia, course.nombre, course.nrc, course.periodo]
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [query]);

  const count = filtered.length;
  const showing =
    count === 0 ? "Showing 0 to 0 of 0 entries" : `Showing 1 to ${count} of ${count} entries`;

  return (
    <section>
      <h3 className="mt-4 p-2 bg-secondary text-white">
        <strong>DETALLE DE CURSOS</strong>
      </h3>
      <div className="row">
        <div className="col-md-8"></div>
        <div className="col-md-4 py-2">
          <input
            type="search"
            className="form-control"
            placeholder="Buscar..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Buscar materia, nombre, NRC o período"
          />
        </div>
      </div>
      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th className="nowrap">Materia</th>
              <th className="nowrap">Curso</th>
              <th className="nowrap">Nombre del Curso</th>
              <th className="nowrap">Modalidad</th>
              <th className="nowrap">Nivel</th>
              <th className="nowrap">Créditos</th>
              <th className="nowrap">Nota</th>
              <th className="nowrap">NRC</th>
              <th className="nowrap">Período</th>
              <th className="nowrap">I/E</th>
              <th className="nowrap">Origen</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((course) => (
              <tr key={`${course.nrc}-${course.periodo}-${course.materia}-${course.curso}`}>
                <td>{course.materia}</td>
                <td>{course.curso}</td>
                <td>{course.nombre}</td>
                <td>{course.modalidad}</td>
                <td>{course.nivel}</td>
                <td className="text-center">{course.creditos}</td>
                <td>
                  <GradeCell nota={course.nota} pending={course.pending} />
                </td>
                <td>{course.nrc}</td>
                <td>{course.periodo}</td>
                <td>{course.ie}</td>
                <td>{course.origen}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-muted">{showing}</p>
      <p className="text-danger">{gradeNote}</p>
    </section>
  );
}
