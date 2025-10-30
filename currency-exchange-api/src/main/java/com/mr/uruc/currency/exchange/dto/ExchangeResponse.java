package com.mr.uruc.currency.exchange.dto;

import lombok.Builder;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Builder
public record ExchangeResponse(
        UUID fromAccountId,
        UUID toAccountId,
        BigDecimal amountExchanged,
        BigDecimal rate,
        Instant timestamp
) {
}
