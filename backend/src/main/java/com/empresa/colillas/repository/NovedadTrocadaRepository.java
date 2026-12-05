package com.empresa.colillas.repository;

import com.empresa.colillas.domain.entity.NovedadTrocada;
import com.empresa.colillas.domain.enums.EstadoProceso;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NovedadTrocadaRepository extends JpaRepository<NovedadTrocada, Long> {

    List<NovedadTrocada> findByEstadoProcesoOrderByFechaRegistroAsc(EstadoProceso estadoProceso);

    List<NovedadTrocada> findByOficinaIdOrderByFechaRegistroDesc(Long oficinaId);

    List<NovedadTrocada> findByAsesoraCedulaOrderByFechaRegistroDesc(String cedula);

    long countByEstadoProceso(EstadoProceso estadoProceso);
}
