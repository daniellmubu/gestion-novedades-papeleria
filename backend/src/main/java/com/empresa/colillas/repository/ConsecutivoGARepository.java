package com.empresa.colillas.repository;

import com.empresa.colillas.domain.entity.ConsecutivoGA;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ConsecutivoGARepository extends JpaRepository<ConsecutivoGA, Long> {

    Optional<ConsecutivoGA> findByAnio(Integer anio);

    boolean existsByAnio(Integer anio);
}
