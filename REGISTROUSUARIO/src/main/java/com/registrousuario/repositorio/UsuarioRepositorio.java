package com.registrousuario.repositorio;

import com.registrousuario.modelo.Usuario;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

@Repository
public class UsuarioRepositorio {

    private final List<Usuario> usuarios = new ArrayList<>();

    public List<Usuario> listarTodos() {
        return Collections.unmodifiableList(usuarios);
    }

    public Usuario guardar(Usuario usuario) {
        usuarios.add(usuario);
        return usuario;
    }

    public Optional<Usuario> buscarPorCedula(String cedula) {
        return usuarios.stream()
                .filter(usuario -> usuario.getCedula().equals(cedula))
                .findFirst();
    }
}
