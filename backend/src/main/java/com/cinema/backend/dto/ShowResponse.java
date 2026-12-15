
package com.cinema.backend.dto;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

public class ShowResponse {

    private Long showId;
    private String theatreName;
    private String address;
    private String city;
    private OffsetDateTime startsAt;
    private OffsetDateTime endsAt;
    private String language;
    private String screenName;
    private BigDecimal minimumPrice;

    public ShowResponse(Long showId, String theatreName,
            String address, String city,
            OffsetDateTime startsAt, OffsetDateTime endsAt,
            String language, String screenName,
            BigDecimal minimumPrice) {

        this.showId = showId;
        this.theatreName = theatreName;
        this.address = address;
        this.city = city;
        this.startsAt = startsAt;
        this.endsAt = endsAt;
        this.language = language;
        this.screenName = screenName;
        this.minimumPrice = minimumPrice;
    }

    public Long getShowId() {
        return showId;
    }

    public String getTheatreName() {
        return theatreName;
    }

    public String getAddress() {
        return address;
    }

    public String getCity() {
        return city;
    }

    public OffsetDateTime getStartsAt() {
        return startsAt;
    }

    public OffsetDateTime getEndsAt() {
        return endsAt;
    }

    public String getLanguage() {
        return language;
    }

    public String getScreenName() {
        return screenName;
    }

    public BigDecimal getMinimumPrice() {
        return minimumPrice;
    }
}
