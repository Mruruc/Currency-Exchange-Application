package com.mr.uruc.currency.exchange.repository;

import com.mr.uruc.currency.exchange.model.Account;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface AccountRepository extends JpaRepository<Account, UUID> {

    List<Account> findAccountsByUserId(String userId);

    @Query("SELECT a FROM Account a WHERE a.currency = 'PLN' AND a.userId = :userId")
    Optional<Account> findAccountsByCurrency_PLNAndUserId(@Param("userId") String userId);


    /**
     * Finds an account by its ID and applies a PESSIMISTIC_WRITE lock.
     * This locks the database row until the current transaction commits,
     * preventing other transactions from modifying it.
     */
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT a FROM Account a WHERE a.id = :id")
    Optional<Account> findAccountForUpdate(UUID id);
}
