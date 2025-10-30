package com.mr.uruc.currency.exchange.repository;

import com.mr.uruc.currency.exchange.model.Transaction;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface TransactionRepository extends JpaRepository<Transaction, UUID> {

    @EntityGraph(attributePaths = {"accountFrom", "accountTo"})
    List<Transaction> findAllByUserId(String userId);


    @Query("""
            SELECT t FROM Transaction t
            LEFT JOIN FETCH t.accountFrom
            LEFT JOIN FETCH t.accountTo
            WHERE t.userId = :userId
            AND (t.accountTo.id = :accountId OR t.accountFrom.id = :accountId)
            ORDER BY t.createdAt DESC
        """)
    List<Transaction> findAllByUserIdAndToAccount(@Param("userId") String userId, @Param("accountId") UUID accountId);


}
