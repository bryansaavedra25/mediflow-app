function PanelMedico() {

    const enviarResultado = () => {
        alert("Resultado enviado al médico")
    }

    const alertaAlergia = () => {
        alert("Alerta: paciente con alergia detectada")
    }

    const alertaMedicamento = () => {
        alert("Interacción medicamentosa detectada")
    }

    const alertaLaboratorio = () => {
        alert("Resultado crítico de laboratorio")
    }

    return (
        <div>
            <h1>MediFlow</h1>

            <p>Sistema de interoperabilidad médica</p>

            <h2>Alertas clínicas activas</h2>

            <button onClick={enviarResultado}>
                Enviar resultado urgente
            </button>

            <br /><br />

            <button onClick={alertaAlergia}>
                Detectar alergia
            </button>

            <br /><br />

            <button onClick={alertaMedicamento}>
                Revisar medicamentos
            </button>

            <br /><br />

            <button onClick={alertaLaboratorio}>
                Resultado crítico
            </button>

        </div>
    )
}

export default PanelMedico