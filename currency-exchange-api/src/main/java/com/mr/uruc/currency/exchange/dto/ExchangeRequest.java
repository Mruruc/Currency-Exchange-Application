package com.mr.uruc.currency.exchange.dto;

import java.math.BigDecimal;
import java.util.UUID;

public record ExchangeRequest(
        UUID fromAccountId,
        UUID toAccountId,
        BigDecimal amount,
        BigDecimal rate
) {
}
