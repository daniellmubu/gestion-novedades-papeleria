package com.empresa.colillas.config;

import com.empresa.colillas.domain.entity.Asesora;
import com.empresa.colillas.domain.entity.ConsecutivoGA;
import com.empresa.colillas.domain.entity.Oficina;
import com.empresa.colillas.domain.entity.TarifaPapeleria;
import com.empresa.colillas.domain.entity.Usuario;
import com.empresa.colillas.domain.enums.CategoriaVinculacion;
import com.empresa.colillas.domain.enums.Rol;
import com.empresa.colillas.domain.enums.TipoRollo;
import com.empresa.colillas.repository.AsesoraRepository;
import com.empresa.colillas.repository.ConsecutivoGARepository;
import com.empresa.colillas.repository.OficinaRepository;
import com.empresa.colillas.repository.TarifaPapeleriaRepository;
import com.empresa.colillas.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    public static final String SEED_PASSWORD = "Colillas123*";

    private final OficinaRepository oficinaRepository;
    private final AsesoraRepository asesoraRepository;
    private final TarifaPapeleriaRepository tarifaPapeleriaRepository;
    private final UsuarioRepository usuarioRepository;
    private final ConsecutivoGARepository consecutivoGARepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) {
        Oficina oficina = oficinaRepository.findByCodigo("CHAPARRAL")
                .orElseGet(() -> oficinaRepository.save(
                        Oficina.builder()
                                .codigo("CHAPARRAL")
                                .nombre("Oficina CHAPARRAL")
                                .correoOficina("chaparral@empresa.com")
                                .administradoraNombre("ADMINISTRADORA CHAPARRAL")
                                .activa(true)
                                .build()
                ));

        if (!tarifaPapeleriaRepository.existsByCategoriaVinculacionAndTipoRollo(
                CategoriaVinculacion.NOMINA, TipoRollo.LW_TERMICO)) {
            tarifaPapeleriaRepository.save(
                    TarifaPapeleria.builder()
                            .categoriaVinculacion(CategoriaVinculacion.NOMINA)
                            .tipoRollo(TipoRollo.LW_TERMICO)
                            .valorUnitario(new BigDecimal("25.00"))
                            .build()
            );
        }

        int anioActual = LocalDate.now().getYear();
        if (!consecutivoGARepository.existsByAnio(anioActual)) {
            consecutivoGARepository.save(
                    ConsecutivoGA.builder()
                            .anio(anioActual)
                            .ultimoNumero(320)
                            .build()
            );
        }

        if (!asesoraRepository.existsById("1106774993")) {
            asesoraRepository.save(
                    Asesora.builder()
                            .cedula("1106774993")
                            .nombreCompleto("ADRIANA PATRICIA MENDOZA")
                            .categoriaVinculacion(CategoriaVinculacion.NOMINA)
                            .oficina(oficina)
                            .activa(true)
                            .build()
            );
        }

        crearUsuarioSiNoExiste(
                "activos", "Usuario Activos", "activos@empresa.com",
                Rol.ACTIVOS, oficina
        );
        crearUsuarioSiNoExiste(
                "oficina", "Administrador de Oficina Chaparral", "oficina.chaparral@empresa.com",
                Rol.ADMINISTRADOR_OFICINA, oficina
        );
        crearUsuarioSiNoExiste(
                "monitoreo", "Usuario Monitoreo", "monitoreo@empresa.com",
                Rol.MONITOREO, oficina
        );
        crearUsuarioSiNoExiste(
                "almacen", "Usuario Almacén", "almacen@empresa.com",
                Rol.ALMACEN, oficina
        );

        log.info("Datos semilla verificados. Usuarios de prueba: activos, oficina, monitoreo, almacen / {}",
                SEED_PASSWORD);
    }

    private void crearUsuarioSiNoExiste(
            String username,
            String nombreCompleto,
            String email,
            Rol rol,
            Oficina oficina
    ) {
        if (usuarioRepository.existsByUsername(username) || usuarioRepository.existsByEmail(email)) {
            return;
        }

        usuarioRepository.save(
                Usuario.builder()
                        .username(username)
                        .password(passwordEncoder.encode(SEED_PASSWORD))
                        .nombreCompleto(nombreCompleto)
                        .email(email)
                        .rol(rol)
                        .oficina(oficina)
                        .activo(true)
                        .build()
        );
    }
}
