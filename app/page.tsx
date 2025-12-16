// app/page.tsx
// Este archivo representa una versión aislada del módulo Inventario
// utilizada únicamente para fines académicos (Evidencia GA7-220501096-AA4-EV03)

interface Planta {
  id: number;
  nombre: string;
  tipo: string;
  estado: string;
  ubicacion: string;
}

export default function InventarioPage() {
  // Defino un arreglo estático de datos para simular la información del inventario
  // No utilizo backend ni API porque el objetivo es demostrar la codificación frontend
  const plantas: Planta[] = [
    {
      id: 1,
      nombre: "Echeveria",
      tipo: "Suculenta",
      estado: "Saludable",
      ubicacion: "Invernadero 1",
    },
    {
      id: 2,
      nombre: "Aloe Vera",
      tipo: "Medicinal",
      estado: "En observación",
      ubicacion: "Zona exterior",
    },
    {
      id: 3,
      nombre: "Lavanda",
      tipo: "Ornamental",
      estado: "Saludable",
      ubicacion: "Invernadero 2",
    },
  ];

  return (
    <main style={styles.page}>
      {/* Header incluido únicamente para esta evidencia,
          con el fin de demostrar estructura visual frontend */}
      <header style={styles.header}>
        <h1>Agroecoalmacen</h1>
        <p>Módulo de Inventario</p>
      </header>

      {/* Contenedor principal centrado que simula el panel del inventario */}
      <section style={styles.container}>
        <h2 style={styles.title}>Inventario de Plantas</h2>

        {/* Renderizo las tarjetas utilizando .map(),
            lo que permite reutilizar la estructura visual */}
        <div style={styles.cards}>
          {plantas.map((planta) => (
            <div key={planta.id} style={styles.card}>
              <h3>{planta.nombre}</h3>
              <p><strong>Tipo:</strong> {planta.tipo}</p>
              <p><strong>Estado:</strong> {planta.estado}</p>
              <p><strong>Ubicación:</strong> {planta.ubicacion}</p>
            </div>
          ))}
        </div>

        {/* Tabla informativa para complementar la visualización del inventario */}
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Tipo</th>
              <th>Estado</th>
              <th>Ubicación</th>
            </tr>
          </thead>
          <tbody>
            {plantas.map((planta) => (
              <tr key={planta.id}>
                <td>{planta.nombre}</td>
                <td>{planta.tipo}</td>
                <td>{planta.estado}</td>
                <td>{planta.ubicacion}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Footer agregado solo para esta actividad académica */}
      <footer style={styles.footer}>
        <p>Proyecto Agroecoalmacen - Evidencia GA7-AA4-EV03  -  Rafael Hernández</p>
      </footer>
    </main>
  );
}

/* Estilos inline para mantener el proyecto simple y autocontenido */
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column" as const,
    backgroundColor: "#f4f6f8",
  },
  header: {
    backgroundColor: "#2f855a",
    color: "white",
    padding: "20px",
    textAlign: "center" as const,
  },
  container: {
    maxWidth: "1000px",
    margin: "40px auto",
    padding: "20px",
    backgroundColor: "white",
    borderRadius: "8px",
  },
  title: {
    textAlign: "center" as const,
    marginBottom: "20px",
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px",
    marginBottom: "30px",
  },
  card: {
    border: "1px solid #e2e8f0",
    borderRadius: "6px",
    padding: "16px",
    backgroundColor: "#f9fafb",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse" as const,
  },
  footer: {
    marginTop: "auto",
    backgroundColor: "#2f855a",
    color: "white",
    textAlign: "center" as const,
    padding: "12px",
  },
};
