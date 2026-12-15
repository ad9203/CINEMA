
package com.cinema.backend.dto;

import java.math.BigDecimal;

public class SeatResponse {

    private Long showSeatId;
    private String rowLabel;
    private Integer seatNumber;
    private String seatType;
    private BigDecimal price;
    private String status;

    public SeatResponse(Long showSeatId, String rowLabel,
            Integer seatNumber, String seatType,
            BigDecimal price, String status) {

        this.showSeatId = showSeatId;
        this.rowLabel = rowLabel;
        this.seatNumber = seatNumber;
        this.seatType = seatType;
        this.price = price;
        this.status = status;
    }

    public Long getShowSeatId() {
        return showSeatId;
    }

    public String getRowLabel() {
        return rowLabel;
    }

    public Integer getSeatNumber() {
        return seatNumber;
    }

    public String getSeatType() {
        return seatType;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public String getStatus() {
        return status;
    }
}
