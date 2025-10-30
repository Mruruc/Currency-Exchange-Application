package com.mr.uruc.currency.exchange.controller;

import com.mr.uruc.currency.exchange.dto.ExchangeRequest;
import com.mr.uruc.currency.exchange.dto.ExchangeResponse;
import com.mr.uruc.currency.exchange.service.ExchangeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/exchange")
@RequiredArgsConstructor
@CrossOrigin("*")
public class ExchangeController {
    private final ExchangeService exchangeService;

    @PostMapping
    public ResponseEntity<ExchangeResponse> exchange(
            @RequestBody ExchangeRequest request,
            @AuthenticationPrincipal Jwt jwt) {

        ExchangeResponse response = exchangeService.performExchange(request, jwt);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

}
