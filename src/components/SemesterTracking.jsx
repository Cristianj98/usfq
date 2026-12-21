import { gradeNote, periodTotals, periods, summary } from "../data/kardexData";
import SummaryTable, { ModalityTotals } from "./SummaryTable";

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

export default function SemesterTracking() {
  return (
    <section>
      <h3 className="mt-4 p-2 bg-secondary text-white">
        <strong>CRÉDITOS INSTITUCIONALES</strong>
      </h3>
      {periods.map((period) => (
        <div key={period.code}>
          <h3 className="mt-4">
            <strong>{period.title}</strong>
          </h3>
          <hr />
          <div className="table-responsive">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Materia</th>
                  <th>Curso</th>
                  <th>Nombre Curso</th>
                  <th className="text-center">NRC</th>
                  <th className="text-center">Modalidad</th>
                  <th className="text-center">Nivel</th>
                  <th className="text-end">Intentados</th>
                  <th className="text-end">Aprobados</th>
                  <th className="text-end">Nota</th>
                  <th className="text-end">I/E</th>
                </tr>
              </thead>
              <tbody>
                {period.courses.map((course) => (
                  <tr key={`${period.code}-${course.materia}-${course.curso}-${course.nrc}`}>
                    <td>{course.materia}</td>
                    <td>{course.curso}</td>
                    <td>{course.nombre}</td>
                    <td className="text-center">{course.nrc}</td>
                    <td className="text-center">{course.modalidad}</td>
                    <td className="text-center">{course.nivel}</td>
                    <td className="text-end">{course.intentados}</td>
                    <td className="text-end">{course.aprobados}</td>
                    <td className="text-end">
                      <GradeCell nota={course.nota} pending={course.pending} />
                    </td>
                    <td className="text-end">{course.ie}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th colSpan={6}>Intentadas/Aprobadas/GPA Grado</th>
                  <td className="text-end">
                    <strong>{period.totals.intentadas}</strong>
                  </td>
                  <td className="text-end">
                    <strong>{period.totals.aprobadas}</strong>
                  </td>
                  <td className="text-end">
                    <strong>{period.totals.gpa}</strong>
                  </td>
                  <th></th>
                </tr>
                {period.estadoAcademico ? (
                  <tr>
                    <th>Estado Académico</th>
                    <td colSpan={9}>{period.estadoAcademico}</td>
                  </tr>
                ) : null}
              </tfoot>
            </table>
          </div>
        </div>
      ))}
      <p className="text-danger">{gradeNote}</p>
      <h3 className="mt-4 p-2 bg-secondary text-white">
        <strong>TOTALES POR PERÍODO</strong>
      </h3>
      <hr />
      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Período</th>
              <th>Tipo crédito</th>
              <th className="text-end">Intentados Sem.</th>
              <th className="text-end">Aprobados Sem.</th>
              <th className="text-end">GPA Sem.</th>
              <th className="text-end">Intentados Acum.</th>
              <th className="text-end">Aprobados Acum.</th>
              <th className="text-end">GPA Acum.</th>
            </tr>
          </thead>
          <tbody>
            {periodTotals.map((row) => (
              <tr key={row.periodo}>
                <td>{row.periodo}</td>
                <td>{row.tipoCredito}</td>
                <td className="text-end">{row.intentadosSem}</td>
                <td className="text-end">{row.aprobadosSem}</td>
                <td className="text-end">
                  <strong>{row.gpaSem}</strong>
                </td>
                <td className="text-end">{row.intentadosAcum}</td>
                <td className="text-end">{row.aprobadosAcum}</td>
                <td className="text-end">
                  <strong>{row.gpaAcum}</strong>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ModalityTotals />
      <SummaryTable title="TOTAL TRANSCRIPT USFQ" rows={summary} bordered />
    </section>
  );
}
