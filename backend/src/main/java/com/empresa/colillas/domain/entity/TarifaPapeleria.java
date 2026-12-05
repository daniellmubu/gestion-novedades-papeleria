package com.empresa.colillas.domain.entity;

import com.empresa.colillas.domain.enums.CategoriaVinculacion;
import com.empresa.colillas.domain.enums.TipoRollo;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Entity
@Table(
        name = "tarifas_papeleria",
        uniqueConstraints = @UniqueConstraint(
                name = "uk_tarifa_categoria_rollo",
                columnNames = {"categoria_vinculacion", "tipo_rollo"}
        )
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TarifaPapeleria {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(name = "categoria_vinculacion", nullable = false, length = 30)
    private CategoriaVinculacion categoriaVinculacion;

    @Enumerated(EnumType.STRING)
    @Column(name = "tipo_rollo", nullable = false, length = 20)
    private TipoRollo tipoRollo;

    @Column(name = "valor_unitario", nullable = false, precision = 12, scale = 2)
    private BigDecimal valorUnitario;
}
