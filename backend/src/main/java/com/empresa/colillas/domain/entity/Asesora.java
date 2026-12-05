package com.empresa.colillas.domain.entity;

import com.empresa.colillas.domain.enums.CategoriaVinculacion;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "asesoras")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Asesora {

    @Id
    @Column(length = 20, nullable = false)
    private String cedula;

    @Column(name = "nombre_completo", nullable = false, length = 180)
    private String nombreCompleto;

    @Enumerated(EnumType.STRING)
    @Column(name = "categoria_vinculacion", nullable = false, length = 30)
    private CategoriaVinculacion categoriaVinculacion;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "oficina_id", nullable = false)
    private Oficina oficina;

    @Builder.Default
    @Column(nullable = false)
    private Boolean activa = true;
}
