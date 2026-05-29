package com.registrousuario.servicio;

import com.registrousuario.modelo.Usuario;
import com.registrousuario.repositorio.UsuarioRepositorio;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UsuarioServicio {

    private final UsuarioRepositorio usuarioRepositorio;

    public UsuarioServicio(UsuarioRepositorio usuarioRepositorio) {
        this.usuarioRepositorio = usuarioRepositorio;
    }

    public List<Usuario> listarUsuarios() {
        return usuarioRepositorio.listarTodos();
    }

    public Usuario registrarUsuario(Usuario usuario) {
        usuarioRepositorio.buscarPorCedula(usuario.getCedula()).ifPresent(usuarioExistente -> {
            throw new IllegalArgumentException("Ya existe un usuario con la cedula " + usuario.getCedula());
        });

        return usuarioRepositorio.guardar(usuario);
    }

    public Optional<Usuario> buscarPorCedula(String cedula) {
        return usuarioRepositorio.buscarPorCedula(cedula);
    }
}
