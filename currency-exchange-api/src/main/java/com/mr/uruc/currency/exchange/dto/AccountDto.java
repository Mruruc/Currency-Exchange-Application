package com.mr.uruc.currency.exchange.dto;

import com.mr.uruc.currency.exchange.model.Currency;

import java.math.BigDecimal;
import java.util.UUID;

public record AccountDto(
        UUID id,
        BigDecimal balance,
        Currency currency
) {
}
