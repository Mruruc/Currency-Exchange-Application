package com.mr.uruc.currency.exchange.service;

import com.mr.uruc.currency.exchange.dto.AccountCreateRequest;
import com.mr.uruc.currency.exchange.dto.AccountDto;
import com.mr.uruc.currency.exchange.model.Account;
import com.mr.uruc.currency.exchange.model.Currency;
import com.mr.uruc.currency.exchange.model.Transaction;
import com.mr.uruc.currency.exchange.repository.AccountRepository;
import com.mr.uruc.currency.exchange.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@Slf4j
@RequiredArgsConstructor
public class AccountService {
    private final AccountRepository accountRepository;
    private final TransactionRepository transactionRepository;

    public void createAccount(AccountCreateRequest request, Jwt jwt) {
        log.info("Creating a new account");

        String userId = jwt.getSubject();
        log.info("user-id: {}", userId);

        var account = Account.builder()
                .userId(userId)
                .currency(Currency.valueOf(request.code()))
                .balance(BigDecimal.ZERO)
                .build();

        accountRepository.save(account);
    }

    public List<AccountDto> getAccountsByUserId(Jwt jwt) {
        log.info("Fetching accounts for user");
        String userId = jwt.getSubject();
        log.info("user-id: {}", userId);

        return accountRepository.findAccountsByUserId(userId).stream()
                .map(account -> new AccountDto(
                        account.getId(),
                        account.getBalance(),
                        account.getCurrency()
                ))
                .toList();
    }

    @Transactional
    public void topUpAccount(BigDecimal amount, Jwt jwt) {
        log.info("Topping up account for user");
        String userId = jwt.getSubject();
        log.info("user-id: {}", userId);

        accountRepository.findAccountsByCurrency_PLNAndUserId(userId)
                .ifPresentOrElse(
                        account -> {
                            account.setBalance(account.getBalance().add(amount));
                            accountRepository.save(account);
                            log.info("Account topped up successfully. New balance: {}", account.getBalance());

                            transactionRepository.save(Transaction.builder()
                                    .userId(userId)
                                    .type(Transaction.Type.TOPUP)
                                    .accountTo(account)
                                    .amountTo(amount)
                                    .build());
                        },
                        () -> {
                            log.error("No PLN account found for user: {}", userId);
                            throw new IllegalStateException("No PLN account found for user");
                        }
                );

    }
}
