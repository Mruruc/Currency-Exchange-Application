package com.mr.uruc.currency.exchange.controller;

import com.mr.uruc.currency.exchange.model.Transaction;
import com.mr.uruc.currency.exchange.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Comparator;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/transactions")
@RequiredArgsConstructor
@CrossOrigin("*")
public class TransactionController {
    private final TransactionRepository transactionRepository;

    @GetMapping
    public List<Transaction> getAllTransactions(@AuthenticationPrincipal Jwt jwt) {
        String userId = jwt.getSubject();
        return transactionRepository.findAllByUserId(userId)
                .stream()
                .sorted(Comparator.comparing(Transaction::getCreatedAt).reversed())
                .toList();
    }

    @GetMapping("/by-account/{accountId}")
    public List<Transaction> getTransactionsByAccountId(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID accountId) {
        String userId = jwt.getSubject();
        return transactionRepository.findAllByUserIdAndToAccount(userId, accountId);
    }
}
