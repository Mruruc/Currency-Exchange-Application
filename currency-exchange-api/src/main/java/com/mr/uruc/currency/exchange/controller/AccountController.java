package com.mr.uruc.currency.exchange.controller;

import com.mr.uruc.currency.exchange.dto.AccountCreateRequest;
import com.mr.uruc.currency.exchange.dto.AccountDto;
import com.mr.uruc.currency.exchange.service.AccountService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.util.List;

@CrossOrigin("*")
@RestController
@RequestMapping("/accounts")
@RequiredArgsConstructor
public class AccountController {
    private final AccountService accountService;

    @GetMapping
    public ResponseEntity<List<AccountDto>> getAccounts(@AuthenticationPrincipal Jwt jwt) {
        var accounts = accountService.getAccountsByUserId(jwt);
        return ResponseEntity.ok(accounts);
    }

    @PostMapping
    public ResponseEntity<Void> createAccount(@RequestBody AccountCreateRequest request,
                                              @AuthenticationPrincipal Jwt jwt) {
        accountService.createAccount(request, jwt);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @PostMapping("/topup")
    public ResponseEntity<Void> credit(@RequestBody BigDecimal amount,
                                       @AuthenticationPrincipal Jwt jwt) {
        accountService.topUpAccount(amount, jwt);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }
}
