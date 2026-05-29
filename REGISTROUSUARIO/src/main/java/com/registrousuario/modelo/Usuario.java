package com.registrousuario.modelo;

import jakarta.validation.constraints.NotBlank;

public class Usuario extends Persona {

    @NotBlank(message = "La condicion medica es obligatoria")
    private String condicionMedica;

    @NotBlank(message = "El servicio es obligatorio")
    private String servicio;

    public Usuario() {
    }

    public Usuario(
            String nombre,
            String cedula,
            int edad,
            String celular,
            String direccion,
            String zona,
            String correo,
            String condicionMedica,
            String servicio
    ) {
        super(nombre, cedula, edad, celular, direccion, zona, correo);
        this.condicionMedica = condicionMedica;
        this.servicio = servicio;
    }

    public String getCondicionMedica() {
        return condicionMedica;
    }

    public void setCondicionMedica(String condicionMedica) {
        this.condicionMedica = condicionMedica;
    }

    public String getServicio() {
        return servicio;
    }

    public void setServicio(String servicio) {
        this.servicio = servicio;
    }
}
