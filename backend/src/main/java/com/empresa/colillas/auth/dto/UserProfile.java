package com.empresa.colillas.auth.dto;

import com.empresa.colillas.domain.entity.Usuario;

public record UserProfile(
        Long id,
        String username,
        String nombreCompleto,
        String email,
        String rol,
        Long oficinaId,
        String oficinaCodigo,
        String oficinaNombre
) {
    public static UserProfile from(Usuario usuario) {
        var oficina = usuario.getOficina();
        return new UserProfile(
                usuario.getId(),
                usuario.getUsername(),
                usuario.getNombreCompleto(),
                usuario.getEmail(),
                usuario.getRol().name(),
                oficina != null ? oficina.getId() : null,
                oficina != null ? oficina.getCodigo() : null,
                oficina != null ? oficina.getNombre() : null
        );
    }
}
