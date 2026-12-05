package com.empresa.colillas.repository;

import com.empresa.colillas.domain.entity.TarifaPapeleria;
import com.empresa.colillas.domain.enums.CategoriaVinculacion;
import com.empresa.colillas.domain.enums.TipoRollo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface TarifaPapeleriaRepository extends JpaRepository<TarifaPapeleria, Long> {

    Optional<TarifaPapeleria> findByCategoriaVinculacionAndTipoRollo(
            CategoriaVinculacion categoriaVinculacion,
            TipoRollo tipoRollo
    );

    boolean existsByCategoriaVinculacionAndTipoRollo(
            CategoriaVinculacion categoriaVinculacion,
            TipoRollo tipoRollo
    );
}
