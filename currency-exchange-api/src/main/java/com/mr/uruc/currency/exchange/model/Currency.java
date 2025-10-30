package com.mr.uruc.currency.exchange.model;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonProperty;

@JsonFormat(shape = JsonFormat.Shape.OBJECT)
public enum Currency {
    USD("US Dollar", "$"),
    EUR("Euro", "€"),
    GBP("British Pound", "£"),
    PLN("Polish Zloty", "zł"),
    JPY("Japanese Yen", "¥");

    private final String name;
    private final String symbol;


    Currency(String name, String symbol) {
        this.name = name;
        this.symbol = symbol;
    }

    @JsonProperty("code")
    public String getCode() {
        return name();
    }

    @JsonProperty("name")
    public String getDisplayName() {
        return name;
    }

    @JsonProperty("symbol")
    public String getSymbol() {
        return symbol;
    }
}
