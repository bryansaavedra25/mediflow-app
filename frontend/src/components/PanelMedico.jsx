function PanelMedico() {

    const enviarResultado = () => {
        alert("Resultado enviado al médico")
    }

    return (
        <div>
            <h1>MediFlow</h1>

            <p>Sistema de interoperabilidad médica</p>

            <h2>Alertas clínicas activas</h2>

            <button onClick={enviarResultado}>
                Enviar resultado urgente
            </button>
        </div>
    )
}

export default PanelMedico