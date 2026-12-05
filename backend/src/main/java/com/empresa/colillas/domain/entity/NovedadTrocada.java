package com.empresa.colillas.domain.entity;

import com.empresa.colillas.domain.enums.EstadoIA;
import com.empresa.colillas.domain.enums.EstadoProceso;
import com.empresa.colillas.domain.enums.Plataforma;
import com.empresa.colillas.domain.enums.TipoRollo;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(
        name = "novedades_trocadas",
        indexes = {
                @Index(name = "idx_novedad_estado_proceso", columnList = "estado_proceso"),
                @Index(name = "idx_novedad_fecha_incidente", columnList = "fecha_incidente"),
                @Index(name = "idx_novedad_oficina", columnList = "oficina_id"),
                @Index(name = "idx_novedad_asesora", columnList = "asesora_cedula")
        }
)
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class NovedadTrocada {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Consecutivo tipo GA-321. Solo se asigna cuando la novedad aplica para cobro.
     */
    @Column(name = "consecutivo_ga", unique = true, length = 20)
    private String consecutivoGA;

    @Column(name = "fecha_incidente", nullable = false)
    private LocalDate fechaIncidente;

    @Column(name = "fecha_registro", nullable = false, updatable = false)
    private LocalDateTime fechaRegistro;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "oficina_id", nullable = false)
    private Oficina oficina;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "asesora_cedula", referencedColumnName = "cedula", nullable = false)
    private Asesora asesora;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Plataforma plataforma;

    @Enumerated(EnumType.STRING)
    @Column(name = "tipo_rollo", nullable = false, length = 20)
    private TipoRollo tipoRollo;

    @Column(name = "serie_inicial", length = 60)
    private String serieInicial;

    @Column(name = "serie_final", length = 60)
    private String serieFinal;

    @Column(name = "cantidad_colillas", nullable = false)
    private Integer cantidadColillas;

    @Builder.Default
    @Column(name = "valor_total_cobro", nullable = false, precision = 14, scale = 2)
    private BigDecimal valorTotalCobro = BigDecimal.ZERO;

    @Builder.Default
    @Column(name = "colillas_fisicas", nullable = false)
    private Boolean colillasFisicas = false;

    @Builder.Default
    @Column(name = "series_igualadas", nullable = false)
    private Boolean seriesIgualadas = false;

    @Builder.Default
    @Column(name = "formato_fr_ga_69_diligenciado", nullable = false)
    private Boolean formatoFrGa69Diligenciado = false;

    @Column(name = "descripcion_hechos", columnDefinition = "TEXT")
    private String descripcionHechos;

    @Column(name = "ruta_foto_informe_libre", length = 500)
    private String rutaFotoInformeLibre;

    @Builder.Default
    @Enumerated(EnumType.STRING)
    @Column(name = "estado_ia", nullable = false, length = 20)
    private EstadoIA estadoIA = EstadoIA.PENDIENTE;

    @Column(name = "observaciones_ia", columnDefinition = "TEXT")
    private String observacionesIA;

    @Builder.Default
    @Enumerated(EnumType.STRING)
    @Column(name = "estado_proceso", nullable = false, length = 40)
    private EstadoProceso estadoProceso = EstadoProceso.REGISTRADO_SIN_COBRO;

    @Column(name = "numero_nota_debito", length = 60)
    private String numeroNotaDebito;

    @Column(name = "ruta_pdf_fr_ga_136", length = 500)
    private String rutaPdfFrGa136;

    @Column(name = "ruta_png_fr_ga_136", length = 500)
    private String rutaPngFrGa136;

    @PrePersist
    private void inicializarRegistro() {
        if (fechaRegistro == null) {
            fechaRegistro = LocalDateTime.now();
        }
        if (valorTotalCobro == null) {
            valorTotalCobro = BigDecimal.ZERO;
        }
    }
}
