import { modalityTotals } from "../data/kardexData";

export default function SummaryTable({ title, rows, bordered = false }) {
  return (
    <section>
      <h3 className="mt-4 p-2 bg-secondary text-white">
        <strong>{title}</strong>
      </h3>
      <div className="table-responsive">
        <table className={`table table-striped${bordered ? " table-bordered" : ""}`}>
          <thead>
            <tr>
              <th></th>
              <th colSpan={2} className="text-center">
                Materias
              </th>
              <th colSpan={2} className="text-center">
                Créditos
              </th>
              <th></th>
            </tr>
            <tr>
              <th></th>
              <th className="text-end">Intentadas</th>
              <th className="text-end">Aprobadas</th>
              <th className="text-end">Intentados</th>
              <th className="text-end">Aprobados</th>
              <th className="text-end">GPA Acumulado</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th>{row.label}</th>
                <td className="text-end">{row.materiasIntentadas}</td>
                <td className="text-end">{row.materiasAprobadas}</td>
                <td className="text-end">{row.creditosIntentados}</td>
                <td className="text-end">{row.creditosAprobados}</td>
                <td className="text-end">{row.gpa}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function ModalityTotals() {
  return (
    <section>
      <h3 className="mt-4 p-2 bg-secondary text-white">
        <strong>TOTALES POR MODALIDAD</strong>
      </h3>
      <div className="col-md-8 offset-md-2">
        <div className="table-responsive">
          <table className="table table-striped">
            <tbody>
              {modalityTotals.map((row) => (
                <tr key={row.label}>
                  <td>{row.label}</td>
                  <td className="text-end">{row.creditos}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
