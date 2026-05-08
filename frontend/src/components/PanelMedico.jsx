import { useState } from 'react'

function PanelMedico() {

    const [mensaje, setMensaje] = useState("")

    const enviarResultado = () => {
        setMensaje("Resultado enviado al médico")
    }

    const alertaAlergia = () => {
        setMensaje("Alerta: paciente con alergia detectada")
    }

    const alertaMedicamento = () => {
        setMensaje("Interacción medicamentosa detectada")
    }

    const alertaLaboratorio = () => {
        setMensaje("Resultado crítico de laboratorio")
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

            <br /><br />

            <h3>Notificación del sistema:</h3>

            <p>{mensaje}</p>

        </div>
    )
}

export default PanelMedico