package com.mr.uruc.currency.exchange.oauth;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.oauth2.core.OAuth2TokenValidator;
import org.springframework.security.oauth2.core.OAuth2TokenValidatorResult;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtValidators;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    public static final String REALM_ACCESS_ROLES = "realm_access.roles";
    public static final String AUTHORITY_PREFIX = "ROLE_";

    private static final String ISSUER_LOCALHOST = "http://localhost:9090/realms/currency-exchange-realm";
    private static final String ISSUER_EMULATOR = "http://10.0.2.2:9090/realms/currency-exchange-realm";

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity httpSecurity) throws Exception {
        httpSecurity
                .csrf(AbstractHttpConfigurer::disable)
                .authorizeHttpRequests(authz -> authz
                        .anyRequest().authenticated()
                )
                .oauth2ResourceServer(oauth2 -> oauth2
                        .jwt(jwt -> jwt
                                .decoder(jwtDecoder())
                                .jwtAuthenticationConverter(jwtAuthenticationConverter())
                        )
                );

        return httpSecurity.build();
    }


    @Bean
    public JwtDecoder jwtDecoder() {
        NimbusJwtDecoder jwtDecoder =
                NimbusJwtDecoder.withJwkSetUri(ISSUER_LOCALHOST + "/protocol/openid-connect/certs").build();

        OAuth2TokenValidator<Jwt> withLocalhost = JwtValidators.createDefaultWithIssuer(ISSUER_LOCALHOST);
        OAuth2TokenValidator<Jwt> withEmulator = JwtValidators.createDefaultWithIssuer(ISSUER_EMULATOR);

        OAuth2TokenValidator<Jwt> combinedValidator = jwt -> {
            OAuth2TokenValidatorResult result = withLocalhost.validate(jwt);
            if (result.hasErrors()) {
                result = withEmulator.validate(jwt);
            }
            return result;
        };

        jwtDecoder.setJwtValidator(combinedValidator);
        return jwtDecoder;
    }

    private JwtAuthenticationConverter jwtAuthenticationConverter() {
        JwtGrantedAuthoritiesConverter jwtGrantedAuthoritiesConverter = new JwtGrantedAuthoritiesConverter();
        jwtGrantedAuthoritiesConverter.setAuthoritiesClaimName(REALM_ACCESS_ROLES);
        jwtGrantedAuthoritiesConverter.setAuthorityPrefix(AUTHORITY_PREFIX);

        JwtAuthenticationConverter jwtAuthenticationConverter = new JwtAuthenticationConverter();
        jwtAuthenticationConverter.setJwtGrantedAuthoritiesConverter(jwtGrantedAuthoritiesConverter);

        return jwtAuthenticationConverter;
    }
}
