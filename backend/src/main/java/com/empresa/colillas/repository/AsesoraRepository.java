package com.empresa.colillas.repository;

import com.empresa.colillas.domain.entity.Asesora;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AsesoraRepository extends JpaRepository<Asesora, String> {

    List<Asesora> findByOficinaIdAndActivaTrue(Long oficinaId);

    List<Asesora> findByActivaTrue();

    long countByOficinaId(Long oficinaId);
}
