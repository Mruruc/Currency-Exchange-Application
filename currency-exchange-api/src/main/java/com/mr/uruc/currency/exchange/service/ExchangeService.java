package com.mr.uruc.currency.exchange.service;

import com.mr.uruc.currency.exchange.dto.ExchangeRequest;
import com.mr.uruc.currency.exchange.dto.ExchangeResponse;
import com.mr.uruc.currency.exchange.exception.ExchangeException;
import com.mr.uruc.currency.exchange.model.Account;
import com.mr.uruc.currency.exchange.model.Transaction;
import com.mr.uruc.currency.exchange.repository.AccountRepository;
import com.mr.uruc.currency.exchange.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class ExchangeService {
    private final AccountRepository accountRepository;
    private final TransactionRepository transactionRepository;

    @Transactional
    public ExchangeResponse performExchange(ExchangeRequest request, Jwt jwt) {

        String userId = jwt.getSubject();

        log.info("Attempting exchange for user: {} from account: {} to account: {}",
                userId, request.fromAccountId(), request.toAccountId());

        // 1. Validate the request payload
        validateRequest(request);

        // 2. Fetch accounts with write lock and validate ownership
        UUID fromAccountId = request.fromAccountId();
        UUID toAccountId = request.toAccountId();

        Account fromAccount = getAccountAndCheckOwnership(fromAccountId, userId);
        Account toAccount = getAccountAndCheckOwnership(toAccountId, userId);


        // 3. Validate exchange preconditions
        validateExchangePreconditions(fromAccount, toAccount);

        // 4. Calculate converted amount
        BigDecimal convertedAmount = request.amount().multiply(request.rate());

        // 5. Perform debit and credit
        try {
            fromAccount.debit(request.amount());
            toAccount.credit(convertedAmount);
        } catch (IllegalArgumentException e) {
            log.warn("Insufficient funds for user: {} in account: {}", userId, fromAccount.getId());
            throw new ExchangeException("Insufficient funds in account " + fromAccount.getId());
        }

        // 6. Save updated accounts
        accountRepository.saveAll(List.of(fromAccount, toAccount));


        // 7. Log the transaction
        Transaction transaction = createAndSaveTransaction(request, userId, fromAccount, toAccount, convertedAmount);

        log.info("Exchange successful for user: {}. Transaction ID: {}", userId, transaction.getId());

        // 8. Return response
        return ExchangeResponse.builder()
                .fromAccountId(request.fromAccountId())
                .toAccountId(request.toAccountId())
                .amountExchanged(request.amount())
                .rate(request.rate())
                .timestamp(Instant.now())
                .build();

    }

    private void validateRequest(ExchangeRequest request) {
        if (request.amount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new ExchangeException("Exchange amount must be positive.");
        }
        if (request.rate().compareTo(BigDecimal.ZERO) <= 0) {
            throw new ExchangeException("Exchange rate must be positive.");
        }
        if (request.fromAccountId().equals(request.toAccountId())) {
            throw new ExchangeException("Cannot exchange to and from the same account.");
        }
    }

    /**
     * Fetches an account using a pessimistic write lock and verifies ownership.
     */
    private Account getAccountAndCheckOwnership(UUID accountId, String userId) {
        Account account = accountRepository.findAccountForUpdate(accountId)
                .orElseThrow(() -> new ExchangeException("Account not found: " + accountId));

        if (!account.getUserId().equals(userId)) {
            log.warn("User: {} attempted unauthorized access to account: {}", userId, accountId);
            throw new ExchangeException("User does not own account: " + accountId);
        }
        return account;
    }

    /**
     * Validates business rules for the exchange.
     */
    private void validateExchangePreconditions(Account fromAccount, Account toAccount) {
        if (fromAccount.getCurrency().equals(toAccount.getCurrency())) {
            throw new ExchangeException("Cannot exchange between accounts of the same currency.");
        }
    }

    /**
     * Creates and saves the transaction record.
     */
    private Transaction createAndSaveTransaction(ExchangeRequest request, String userId,
                                                 Account fromAccount, Account toAccount,
                                                 BigDecimal convertedAmount) {

        final Transaction transaction = Transaction.builder()
                .userId(userId)
                .accountFrom(fromAccount)
                .accountTo(toAccount)
                .type(Transaction.Type.EXCHANGE)
                .amountFrom(request.amount())
                .amountTo(convertedAmount)
                .rate(request.rate())
                .fee(BigDecimal.ZERO)
                .build();

        return transactionRepository.save(transaction);
    }

}
